require "set"
require_relative "paper_media"

module PaperCatalog
  class Taxonomy
    attr_reader :roots, :labels

    def initialize(sections)
      @labels, @nodes, @ancestors, @matches = {}, {}, {}, {}
      @rules = { "sensor" => [], "condition" => [], "backbone" => [] }
      @roots = sections.map do |section|
        category = node("category:#{section.fetch('id')}", section.fetch("name"))
        section.fetch("facets").each do |facet|
          prefix = facet.fetch("id") + "."
          group = node("facet:#{facet['id']}", facet.fetch("name"))
          category["children"] << group
          facet.fetch("tags").each do |slug, tag|
            id = prefix + slug
            @labels[id] = tag.fetch("label")
            item = node(id, @labels[id])
            item["aliases"] = tag["aliases"] if tag.key?("aliases")
          end
          facet["tags"].each do |slug, tag|
            id = prefix + slug
            parent = tag["parent"] ? @nodes.fetch(prefix + tag["parent"]) : group
            item = @nodes.fetch(id)
            if tag["parent"]
              short = item["label"].delete_suffix(" #{parent['label']}")
              item["branch_label"] = short if short != item["label"]
            end
            parent["children"] << item
            @matches[id] = [parent["id"], tag["match"]] if tag["match"]
          end
        end
        category
      end
      @roots.each { |root| index(root, []) }
      raise "Cycle in paper tag hierarchy" unless @ancestors.size == @nodes.size
    end

    def expand(ids, scope = nil)
      tags = ids.to_set
      ids.each { |id| @ancestors.fetch(id).each { |ancestor| tags << ancestor if @labels.key?(ancestor) } }
      Array(@rules[scope]).each do |id, required|
        tags << id if required.all? { |key| tags.include?(key) }
      end
      tags.to_a
    end

    def computed?(id)
      @matches.key?(id)
    end

    def evidence_rows(shared, conditions)
      common = expand(shared)
      (conditions.empty? ? [{}] : conditions).flat_map do |condition|
        context = common + expand(Array(condition["tags"]), "condition")
        if (base = condition["base_model"])
          context.concat(expand(["lineage.reused", base], "backbone"))
        end
        sensors = Array(condition["sensors"])
        (sensors.empty? ? [[]] : sensors).map do |sensor|
          signals = expand(sensor, "sensor")
          { "tags" => (context + signals).uniq, "sensor" => signals,
            "label" => condition["label"], "source" => condition["source"] }
        end
      end
    end

    def count_paper(ids)
      ids.flat_map { |id| [id, *@ancestors.fetch(id)] }.uniq.each { |id| @nodes.fetch(id)["count"] += 1 }
    end

    private

    def node(id, label)
      raise "Duplicate paper tag ID #{id}" if @nodes.key?(id)
      @nodes[id] = { "id" => id, "label" => label, "children" => [], "count" => 0 }
    end

    def index(item, ancestors)
      id = item["id"]
      @ancestors[id] = ancestors
      if @matches.key?(id)
        parent, rule = @matches.fetch(id)
        scope, evidence = rule.first
        unless rule.size == 1 && @rules.key?(scope) && @labels.key?(parent) && evidence.is_a?(Array) && !evidence.empty? && evidence.all? { |key| @labels.key?(key) }
          raise "Invalid scoped evidence for paper tag #{id}"
        end
        @rules[scope] << [id, [parent, *evidence]]
        item["requires"] = [parent, *evidence]
      end
      item["children"].each { |child| index(child, [*ancestors, id]) }
    end
  end

  class Generator < Jekyll::Generator
    POST_LANGUAGE_TAGS = %w[post-language.korean post-language.english].freeze

    def generate(site)
      taxonomy = Taxonomy.new(site.data.fetch("paper_tags"))
      labels = taxonomy.labels
      identities = Set.new
      media = PaperMedia.prepare(site)
      published_figures = Set.new
      urls = site.pages.group_by(&:url)
      site.pages.select { |page| page.data["layout"] == "paper-brief" }.each do |page|
        data = page.data
        fail_post = ->(error) { raise Jekyll::Errors::FatalException, "#{page.path}: #{error}" }
        %w[paper_id title date summary summary_ko paper_url].each do |key|
          fail_post.call("missing #{key}") if data[key].to_s.strip.empty?
        end
        id = data["paper_id"].to_s.strip.downcase
        fail_post.call("use a versionless arXiv ID and put the version in paper_version") if id.start_with?("arxiv:") && id.match?(/v\d+\z/)
        fail_post.call("duplicate paper_id #{data['paper_id']}") unless identities.add?(id)
        fail_post.call("duplicate permalink #{page.url}") if urls.fetch(page.url).size > 1
        fail_post.call("missing authors") if Array(data["authors"]).empty?
        # Without an explicit byline, jekyll-seo-tag uses the paper's first author.
        data["author"] = site.config.fetch("paper_author")
        format = data["paper_format"]
        headings = if format == "custom"
                     data["custom_sections"]
                   else
                     site.data.fetch("paper_formats").dig(format, "headings")
                   end
        fail_post.call("unknown or empty paper format #{format.inspect}") unless headings.is_a?(Array) && !headings.empty?
        validate_translations(page.content, headings, fail_post)

        shared = Array(data["paper_tags"]) | POST_LANGUAGE_TAGS
        fail_post.call("record backbone tags on a proposed-method condition") if shared.any? { |id| id.start_with?("lineage.") }
        pick = "collection.editors-pick"
        shared << pick if data["editor_pick"] == true && !shared.include?(pick)
        conditions = Array(data["conditions"])
        ids = (shared + conditions.flat_map do |row|
          fail_post.call("each condition needs a label and a source") if row["label"].to_s.empty? || row["source"].to_s.empty?
          fail_post.call("sensors must contain one tag array per sensor") unless Array(row["sensors"]).all? { |sensor| sensor.is_a?(Array) }
          tags = Array(row["tags"])
          base = row["base_model"]
          if base || tags.any? { |tag| tag.start_with?("lineage.") }
            fail_post.call("a backbone needs a proposed-method condition of its own") unless tags.include?("methodrole.proposed-method") && !tags.include?("methodrole.baseline")
          end
          fail_post.call("base_model needs one registered modelname ID") if base && !(base.is_a?(String) && base.start_with?("modelname.") && labels.key?(base))
          tags + Array(base) + Array(row["sensors"]).flatten
        end).uniq
        fail_post.call("select at least one catalog tag") if (ids - POST_LANGUAGE_TAGS).empty?
        missing = ids.reject { |id| labels.key?(id) }
        fail_post.call("unregistered tags: #{missing.join(', ')}") unless missing.empty?
        assigned = ids.select { |id| taxonomy.computed?(id) }
        fail_post.call("record the underlying sensor, experiment or backbone evidence for #{assigned.join(', ')}") unless assigned.empty?
        fail_post.call("Editor's Pick requires the owner's selection (editor_pick: true)") if ids.include?(pick) && data["editor_pick"] != true
        rows = taxonomy.evidence_rows(shared, conditions)
        data["catalog_rows"] = rows
        ids = rows.flat_map { |row| row["tags"] }.uniq
        featured = Array(data["featured_tags"])
        featured = (ids - POST_LANGUAGE_TAGS).first(4) if featured.empty?
        fail_post.call("featured tags must also be assigned") unless (featured - ids).empty?
        data["paper_tags"] = shared
        data["tags"] = ids.map { |id| labels.fetch(id) }.uniq
        data["catalog_tags"] = ids.to_h { |id| [id, labels.fetch(id)] }
        data["card_tags"] = (featured | POST_LANGUAGE_TAGS).to_h { |id| [id, labels.fetch(id)] }
        taxonomy.count_paper(ids)
        Array(data["figures"]).each do |figure|
          %w[image source locator].each do |key|
            fail_post.call("figure is missing #{key}") if figure[key].to_s.strip.empty?
          end
          %w[alt caption].each do |key|
            text = figure[key]
            fail_post.call("figure needs English and Korean #{key}") unless text.is_a?(Hash) && %w[en ko].all? { |lang| !text[lang].to_s.strip.empty? }
          end
          image = figure["image"]
          unless media.key?(image)
            preview = Jekyll.env != "production" && PaperMedia::PATH.match?(image) && File.file?(site.in_source_dir(image.delete_prefix("/")))
            fail_post.call("unregistered figure #{image}") unless preview
          end
          published_figures << image
        end
      end
      site.data["paper_tag_tree"] = taxonomy.roots
      # Figures follow their paper into the published site or the draft preview.
      site.static_files.reject! do |file|
        article_url = file.relative_path[%r{\A(/paper/p/[^/]+/)images/}, 1]
        article_url && !urls.key?(article_url) && !published_figures.include?(file.relative_path)
      end
    end

    private

    def validate_translations(content, headings, fail_post)
      bodies = content.split(/^<!-- paper:ko -->[ \t]*\r?$/, -1)
      fail_post.call("write the English and Korean bodies on either side of <!-- paper:ko -->") unless bodies.size == 2
      %w[en ko].zip(bodies).each do |lang, body|
        preface, *parts = body.split(/^##[ \t]+([^\r\n]+)\r?$/, -1)
        sections = parts.each_slice(2).to_a
        titles = sections.map { |title, _| title.strip }
        fail_post.call("#{lang}: start the body with the five takeaways") unless preface.to_s.strip.empty?
        if lang == "en"
          expected = ["At a Glance", *headings, "Further Analysis"]
          fail_post.call("en: expected sections #{expected.join(', ')}") unless titles == expected
        elsif titles.size != headings.size + 2 || titles.first != "한눈에 보기" || titles.last != "추가 분석"
          fail_post.call("ko: translate each English section from 한눈에 보기 through 추가 분석")
        end
        fail_post.call("#{lang}: write five takeaway bullets") unless sections.first.last.scan(/^[-*][ \t]+\S/).size == 5
        sections.each { |title, text| fail_post.call("#{lang}: empty section #{title}") if text.strip.empty? }
      end
    end
  end
end
