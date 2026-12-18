require "date"

Jekyll::Hooks.register :site, :post_read do |site|
  # jekyll-sitemap only falls back to the publication date for collection documents.
  dated = site.pages.select { |page| page.data["date"] }
  dated.each { |page| page.data["last_modified_at"] ||= page.data["date"] }

  papers = dated.select { |page| page.data["layout"] == "paper-brief" }
  listings = {
    "/" => dated,
    "/paper/" => papers,
    "/paper/tags/" => papers,
    "/work-log/" => dated.select { |page| page.data["section"] == "work-log" }
  }
  site.pages.each do |page|
    items = listings[page.url]
    next unless items

    # Include edits to the listing itself. Never use the build time.
    dates = [page, *items].filter_map { |item| item.data["last_modified_at"] }
    page.data["last_modified_at"] = dates.map { |date| Date.parse(date.to_s) }.max
  end
end
