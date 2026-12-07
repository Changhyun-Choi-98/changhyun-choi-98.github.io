require "bundler/setup"
require "jekyll"
require_relative "../_plugins/link_targets"

site = Jekyll.configuration("quiet" => true)
hosts = site.fetch("internal_link_hosts") + [Addressable::URI.parse(site.fetch("url")).host]
html = <<~HTML
  <a href="/paper/">Papers</a><a href="#results" target="_blank">Results</a>
  <a href="../work-log/" target="_blank">Work Log</a>
  <a href="https://www.changhyunchoi.com/paper/" target="_blank">Blog alias</a>
  <a href="//changhyun-choi-98.github.io/paper/">Pages alias</a>
  <a href="//arxiv.org/abs/1234.56789" target="_self" rel="nofollow Opener">Paper</a>
  <a href="https://changhyunchoi.com.example.org/">External host</a>
  <a href="mailto:editor@example.org">Email</a>
HTML
links = Nokogiri::HTML5(LinkTargets.apply(html, hosts)).css("a")
raise "internal document opened a new tab" unless links.first(5).all? { |a| a["target"].nil? }
links[5..6].each do |link|
  raise "external link did not open a new tab" unless link["target"] == "_blank"
  raise "external tab can access its opener" unless link["rel"].split.include?("noopener")
end
raise "unrelated link relation changed" unless links[5]["rel"].split.sort == %w[nofollow noopener noreferrer]
raise "email link changed" if links.last["target"] || links.last["rel"]

paths = Dir.glob(File.join(ARGV.fetch(0, "_site"), "**", "*.html"))
raise "build the site before running this check" if paths.empty?
paths.each do |path|
  Nokogiri::HTML5.parse(File.read(path)).css("a[href]").each do |link|
    uri = Addressable::URI.parse(link["href"].strip)
    next unless uri.scheme.nil? || %w[http https].include?(uri.scheme.downcase)

    if uri.host.nil? || hosts.include?(uri.host.downcase)
      raise "#{path}: internal target for #{link['href']}" unless [nil, "_self"].include?(link["target"])
    else
      raise "#{path}: external target for #{link['href']}" unless link["target"] == "_blank"
      raise "#{path}: external opener for #{link['href']}" unless link["rel"].to_s.split.include?("noopener")
    end
  end
end
puts "Link target checks passed."
