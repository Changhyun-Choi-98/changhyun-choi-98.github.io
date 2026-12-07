require "addressable/uri"
require "nokogiri"

module LinkTargets
  def self.apply(html, internal_hosts)
    document = Nokogiri::HTML5.parse(html)
    document.css("a[href]").each do |link|
      uri = Addressable::URI.parse(link["href"].strip)
      next unless uri.scheme.nil? || %w[http https].include?(uri.scheme.downcase)

      if uri.host.nil? || internal_hosts.include?(uri.host.downcase)
        link.remove_attribute("target")
      else
        link["target"] = "_blank"
        relations = link["rel"].to_s.split.reject { |rel| rel.casecmp?("opener") }
        link["rel"] = (relations | %w[noopener noreferrer]).join(" ")
      end
    end
    document.to_html
  end
end

Jekyll::Hooks.register [:pages, :documents], :post_render do |page|
  next unless page.output_ext == ".html"

  config = page.site.config
  hosts = Array(config["internal_link_hosts"]) + [Addressable::URI.parse(config["url"]).host]
  page.output = LinkTargets.apply(page.output, hosts.compact.map(&:downcase))
end
