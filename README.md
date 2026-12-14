# changhyun-choi-98.github.io

This repository is for the public GitHub Pages site at <https://changhyunchoi.com>.

It is a Jekyll site based on the [Just the Docs] theme and is deployed with GitHub Pages and GitHub Actions.

## Site URLs

- Primary site URL: <https://changhyunchoi.com>
- GitHub Pages fallback URL: <https://changhyun-choi-98.github.io>
- DNS is managed by Cloudflare.
- The custom domain is configured in GitHub Pages settings.

## Content workflow

The site is page-based. Public articles are Markdown pages with `section`, `subcategory`, `date`, `tags`, `summary`, and a stable `comment_id`. The shared post layout adds one comment thread per article, including bilingual posts. Keep its ID when moving a post. Older `comments` flags belonged to Disqus.

The sitemap uses the article's publication `date` by default. Set `last_modified_at` to the date of a significant revision to the content or links. Keep the original `date` so the article stays in its publication order.

`/profile/` contains the imported legacy public academic homepage. The imported profile assets are scoped under `profile/`; do not move `profile/stylesheet.css` into the global Just the Docs theme stylesheet.

Before publishing profile updates, manually review future dates, affiliation text, and company or project-related text.

## Local development

1. Run `bundle install`.
2. Run `bundle exec jekyll serve`.
3. Open <http://127.0.0.1:4000>.

CI uses Ruby 3.3. On this macOS checkout, use the Homebrew Ruby 3.3 toolchain if the system Ruby is selected:

```sh
PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH" bundle exec jekyll serve
```

[Just the Docs]: https://just-the-docs.github.io/just-the-docs/

## Blog comments

The blog serves its own comment form. A Cloudflare Worker stores comments in D1, verifies Google ID tokens, and emails the owner. Visitors can also post anonymously or with a nickname. Only choosing Google loads its sign-in script. Starting to write a comment loads Cloudflare Turnstile, and the Worker verifies its token before saving. A Google sign-in whose email matches `OWNER_EMAIL` marks the comment as the blog owner's; everyone else is refused the owner's name as a nickname or Google name.

For a local preview, run these commands in `_comments/` with Node 22.13 or later:

```sh
npm ci
npm test
npx wrangler d1 migrations apply DB --local
npm run dev
```

In a second terminal, run `bundle exec jekyll serve --config _config.yml,_comments/local.yml --host 127.0.0.1` from the repository root. Open a post at `http://127.0.0.1:4000`. Wrangler saves simulated messages under `_comments/.wrangler/tmp/email/`. For a real local Google sign-in, add the public web client ID to `_comments/.dev.vars` as `GOOGLE_CLIENT_ID` and authorize the local origin on that client.

For production, run the Wrangler commands below from `_comments/`.

1. Create the D1 database once with `npx wrangler d1 create changhyun-blog-comments`. Copy its `database_id` into the existing `DB` binding in `wrangler.jsonc` and apply `npx wrangler d1 migrations apply DB --remote`.
2. Onboard the sending subdomain `notify.changhyunchoi.com` in Cloudflare Email Sending. Verify the owner's Gmail address as a Cloudflare destination. Sending to a verified destination is included on Workers Free. [Cloudflare sending setup](https://developers.cloudflare.com/email-service/get-started/send-emails/)
3. Create a Google OAuth client of type **Web application** with `https://changhyunchoi.com` as an authorized JavaScript origin and publish its external audience. [Google Identity setup](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)
4. Create a Cloudflare Turnstile widget in Managed mode for `changhyunchoi.com`. Put its site key in `TURNSTILE_SITE_KEY` under `vars` in `wrangler.jsonc` and store its secret with `npx wrangler secret put TURNSTILE_SECRET`. Without the site key, the Worker skips the check. The local `npm run dev` uses Cloudflare's always-pass test keys. [Turnstile setup](https://developers.cloudflare.com/turnstile/get-started/)
5. Deploy with `npx wrangler deploy`. Set the verified recipient with `npx wrangler secret put NOTIFY_TO` and the public web client ID with `npx wrangler secret put GOOGLE_CLIENT_ID`. Production bindings are separate from local preview settings. The Worker's HTTPS origin is configured in `comments_api_url` in `_config.yml`. Clearing this setting hides the form while preserving stored comments.

Each accepted submission gets one comment ID. If email delivery fails, its comment remains visible and a scheduled job retries the notification. The Worker takes post titles and links from the blog's generated `assets/comments/threads.json`.
