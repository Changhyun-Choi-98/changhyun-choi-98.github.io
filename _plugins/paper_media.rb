require "digest"

# The Markdown path identifies a figure. The public URL identifies its bytes.
module PaperMedia
  PATH = %r{\A/paper/(?:p/[\w.-]+|briefs|inference|success-rate)/images/[\w.-]+\.(?:png|jpe?g|webp)\z}i
  URL = %r{\Ahttps://choi-paper-figures-\d{6}\.changhyun-choi-98\.workers\.dev/[0-9a-f]{64}\.(?:png|jpe?g|webp)\z}
  PDF = %r{\A/paper/(?:briefs|inference|success-rate)/images/[^/]+\.pdf\z}i

  def self.prepare(site)
    media = site.data.fetch("paper_media")
    media.each do |path, record|
      unless PATH.match?(path) && URL.match?(record.fetch("url")) && /\A[0-9a-f]{64}\z/.match?(record.fetch("source"))
        raise Jekyll::Errors::FatalException, "Invalid figure record: #{path}"
      end
      local = site.in_source_dir(path.delete_prefix("/"))
      if File.file?(local) && Digest::SHA256.file(local).hexdigest != record["source"]
        raise Jekyll::Errors::FatalException, "Figure changed without updating its manifest: #{path}"
      end
    end
    site.static_files.reject! do |file|
      path = file.relative_path
      PDF.match?(path) || media.key?(path) || (Jekyll.env == "production" && PATH.match?(path))
    end
    media
  end

  def self.rewrite(document, media)
    document.css("img[src], a[href]").each do |node|
      attr = node.name == "img" ? "src" : "href"
      path, suffix = node[attr].split(/(?=[?#])/, 2)
      next unless path&.start_with?("/paper/") && path.include?("/images/")

      if media.key?(path)
        node[attr] = media.fetch(path).fetch("url") + suffix.to_s
      elsif PDF.match?(path) || (Jekyll.env == "production" && PATH.match?(path))
        raise Jekyll::Errors::FatalException, "Unpublished paper asset: #{path}"
      end
    end
  end
end
