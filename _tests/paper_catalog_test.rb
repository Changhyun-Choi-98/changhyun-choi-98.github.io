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

models = taxonomy.evidence_rows([], [
  { "base_model" => "modelname.gr00t-n1-6", "tags" => %w[methodrole.proposed-method lineage.foundation-vla modelname.qwen3-vl] },
  { "base_model" => "modelname.qwen3-vl", "tags" => %w[methodrole.proposed-method lineage.vlm adapt.frozen-backbone] },
  { "tags" => %w[methodrole.baseline modelname.pi0-5 trainstage.fine-tuning] },
  { "base_model" => "modelname.pi0", "tags" => %w[methodrole.proposed-method adapt.architecture-reuse] }
]).map { |row| row["tags"] }
raise "missing GR00T lineage" unless (%w[modelname.gr00t lineage.gr00t-based lineage.gr00t-n1-6-based lineage.pretrained] - models[0]).empty?
raise "a second named model became a backbone" if models[0].include?("lineage.qwen-based")
raise "missing Qwen-VL lineage" unless (%w[lineage.qwen-based lineage.qwen-vl-based lineage.qwen3-vl-based] - models[1]).empty?
raise "baseline became a proposed backbone" unless models[2].include?("modelname.pi") && models[2].none? { |id| id.start_with?("lineage.") }
raise "architecture reuse implied pretrained weights" unless models[3].include?("lineage.pi0-based") && !models[3].include?("lineage.pretrained")

site = Jekyll::Site.new(Jekyll.configuration("source" => File.expand_path("..", __dir__), "quiet" => true))
site.read
unpublished = Jekyll::StaticFile.new(site, site.source, "/paper/p/unpublished-test-paper/images", "figure.png")
site.static_files << unpublished
PaperCatalog::Generator.new.generate(site)
raise "included an unpublished paper's figure" if site.static_files.include?(unpublished)
image_paths = site.static_files.map(&:relative_path).to_set
site.pages.select { |page| page.data["layout"] == "paper-brief" }.each do |page|
  Array(page.data["figures"]).each do |figure|
    path = figure.fetch("image")
    raise "#{page.path}: local copy still deployed" if image_paths.include?(path)
    raise "#{page.path}: missing image URL" unless site.data.fetch("paper_media").key?(path)
  end
  %w[Korean English].each do |label|
    id = "post-language.#{label.downcase}"
    raise "#{page.path}: missing or duplicate #{label} site tag" unless page.data["tags"].count(label) == 1
    raise "#{page.path}: missing #{label} card tag" unless page.data["card_tags"][id] == label
    raise "#{page.path}: missing #{label} search tag" unless page.data["catalog_rows"].all? { |row| row["tags"].count(id) == 1 }
  end
end
puts "Paper catalog evidence checks passed."
