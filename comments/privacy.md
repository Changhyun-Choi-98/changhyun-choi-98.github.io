---
description: "Learn what appears publicly when you comment on this blog, what information is collected and how to request removal of a comment."
layout: default
title: Comment privacy
permalink: /comments/privacy/
nav_exclude: true
---

# Comment privacy

Changhyun Choi operates the comments on this blog. When you post, anyone can read your comment, its date, and the name you choose. You can leave the name as Anonymous or enter a nickname without supplying an email address.

If you choose Google, your browser loads Google's sign-in service and sends a signed identity credential to the blog's comment server. The server checks the credential and the account's email verification status, and compares the email address with the site owner's to label the owner's own comments. It saves your Google display name and shows a Google verification label on the comment. Nicknames and Google names that match the site owner's name are refused for everyone else. The server discards the credential, including its email fields, after handling the submission.

Cloudflare hosts the comment service and database, uses the connection's IP address to limit repeated submissions, and emails the site owner the public name, comment text, and post link. When you start writing a comment, your browser loads Cloudflare Turnstile, which checks that a person rather than an automated program is posting. The comment server sends its result and your IP address to Cloudflare to confirm the check. Comments remain public until the site owner removes them.

To request removal, email Changhyun Choi using the email icon in the sidebar and include the post link and the comment you want removed. [Contact the site owner](mailto:changhyun.choi.98@gmail.com)
