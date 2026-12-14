Jekyll::Hooks.register :site, :post_read do |site|
  # jekyll-sitemap only falls back to the publication date for collection documents.
  site.pages.each do |page|
    page.data["last_modified_at"] ||= page.data["date"] if page.data["date"]
  end
end
