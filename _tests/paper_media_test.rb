require "bundler/setup"
require "jekyll"
require_relative "../_plugins/link_targets"
ENV["JEKYLL_ENV"] = "production"
src = "/paper/p/2601.00001/images/a.png"
url = "https://choi-paper-figures-202612.changhyun-choi-98.workers.dev/#{"a" * 64}.webp"
media = {src => {"url" => url}}
input = %(<a href="#{src}" data-zoom-figure><img src="#{src}" alt="plot"></a><img src="/profile/a.png">)
html = Nokogiri::HTML5(LinkTargets.apply(input, [], media))
raise "wrong zoom" unless html.at_css("a")["href"] == url && html.at_css("a")["target"] == "_blank"
raise "wrong images" unless html.css("img").map { |n| n["src"] } == [url, "/profile/a.png"]
["/paper/briefs/images/lost.png", "/paper/briefs/images/unpublished.pdf"].each do |path|
  begin
    LinkTargets.apply(%(<a href="#{path}">file</a>), [], media)
    raise "unmapped asset accepted: #{path}"
  rescue Jekyll::Errors::FatalException => e
    raise unless e.message.include?(path)
  end
end
puts "Paper asset checks passed."
