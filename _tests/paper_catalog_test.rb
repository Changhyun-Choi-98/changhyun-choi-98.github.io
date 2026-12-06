require "bundler/setup"
require "jekyll"
require "json"
require_relative "../_plugins/paper_catalog"

registry = JSON.parse(File.read(File.expand_path("../_data/paper_tags.json", __dir__)))
taxonomy = PaperCatalog::Taxonomy.new(registry)

rows = taxonomy.evidence_rows(["cameraview.wrist-camera"], [{
  "sensors" => [
    %w[signal.6d-wrench site.wrist origin.measured use.reference-measurement],
    %w[signal.pressure-map site.fingertip origin.measured use.policy-input],
    %w[signal.6d-wrench site.fingertip origin.simulated use.policy-input]
  ]
}])
raise "missing measured wrist result" unless rows[0]["sensor"].include?("signal.measured-wrist-6d-wrench")
raise "missing fingertip pressure map" unless rows[1]["sensor"].include?("signal.fingertip-pressure-map")
raise "missing simulated fingertip result" unless rows[2]["sensor"].include?("signal.simulated-fingertip-6d-wrench")
raise "crossed sensor evidence" if rows.any? { |r| r["tags"].include?("signal.measured-fingertip-6d-wrench") }

rows = taxonomy.evidence_rows(["cameraview.wrist-camera"], [
  { "sensors" => [%w[signal.6d-wrench origin.estimated reference.tcp]] },
  { "sensors" => [%w[signal.6d-wrench site.fingertip origin.measured]] },
  { "sensors" => [%w[signal.6d-wrench]] }
])
raise "missing TCP estimate" unless rows[0]["tags"].include?("signal.estimated-tcp-6d-wrench")
raise "camera mistaken for wrench location" if rows[0]["tags"].include?("signal.wrist-6d-wrench")
raise "missing direct fingertip measurement" unless rows[1]["tags"].include?("signal.measured-fingertip-6d-wrench")
raise "invented location" unless rows[2]["sensor"] == ["signal.6d-wrench"]

rows = taxonomy.evidence_rows(["metric.success-rate"], [
  { "tags" => %w[evalenv.simulation metric.success-rate] },
  { "tags" => %w[evalenv.real-robot metric.latency] }
])
raise "missing simulation metric" unless rows[0]["tags"].include?("metric.simulation-success-rate")
raise "metric leaked between experiments" if rows[1]["tags"].include?("metric.real-robot-success-rate")

site = Jekyll::Site.new(Jekyll.configuration("source" => File.expand_path("..", __dir__), "quiet" => true))
site.read
PaperCatalog::Generator.new.generate(site)
site.pages.select { |page| page.data["layout"] == "paper-brief" }.each do |page|
  %w[Korean English].each do |label|
    id = "post-language.#{label.downcase}"
    raise "#{page.path}: missing or duplicate #{label} site tag" unless page.data["tags"].count(label) == 1
    raise "#{page.path}: missing #{label} card tag" unless page.data["card_tags"][id] == label
    raise "#{page.path}: missing #{label} search tag" unless page.data["catalog_rows"].all? { |row| row["tags"].count(id) == 1 }
  end
end
puts "Paper catalog evidence checks passed."
