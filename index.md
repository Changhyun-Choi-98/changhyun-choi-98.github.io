---
last_modified_at: 2026-12-30
description: "Robot learning notes by Changhyun Choi on dexterous manipulation, tactile sensing and multimodal policies, with paper reviews and robot inference experiments."
title_category: Robot Learning, Dexterous Manipulation and Tactile Sensing
title: Home
layout: default
nav_order: 1
permalink: /
image:
  path: /assets/images/C_Logo.png?v=d5301e51
  width: 360
  height: 405
  alt: Changhyun Choi logo
---

<div style="text-align: center; margin: 2.5rem 0 2rem 0;">

<h1 style="font-size: 1.75rem !important; font-weight: 700; margin-bottom: 0.75rem;">
Robot learning for dexterous manipulation
</h1>

<p style="font-size: 1.05rem; line-height: 1.6; margin: 0 auto; max-width: 720px;">
Notes on <strong>dexterous manipulation</strong>, <strong>tactile sensing</strong>, and <strong>multimodal robot learning</strong>.
</p>

</div>

<div class="home-brand">
  <img class="home-brand-logo" src="{{ page.image.path | relative_url }}" alt="{{ page.image.alt }}">
  <p class="home-brand-caption">(C for "C"hanghyun "C"hoi . "c"om)<br>Adapted from the C programming language logo.</p>
</div>

---

## New Posts

{% assign recent_pages = site.pages | where_exp: "item", "item.date" | sort_pages_for_home %}
{% for recent_page in recent_pages limit:5 %}
  {% if recent_page.tags contains "Writing" %}
    {% assign recent_status = "Writing" %}
    {% assign recent_status_class = "label-yellow" %}
  {% else %}
    {% assign recent_status = "Complete" %}
    {% assign recent_status_class = "label-green" %}
  {% endif %}
- [{{ recent_page.title }}]({{ recent_page.url | relative_url }}) <span class="home-post-meta">{% if recent_page.tags contains "Korean" %}<span class="label label-blue home-post-label">Korean</span>{% endif %}{% if recent_page.tags contains "English" %} <span class="label label-purple home-post-label">English</span>{% endif %} <span class="label {{ recent_status_class }} home-post-label">{{ recent_status }}</span> <span class="text-grey-dk-000 home-post-date">{{ recent_page.date | date: "%Y-%m-%d" }}</span></span>{% if recent_page.summary %}<br>{{ recent_page.summary }}{% endif %}
{% else %}
No posts yet.
{% endfor %}

{% assign more_posts = recent_pages | slice: 5, 45 %}
{% if more_posts.size > 0 %}
<details>
  <summary>More recent posts ({{ more_posts.size }})</summary>
  <ul>
    {% for post in more_posts %}
    <li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a> <span class="text-grey-dk-000 home-post-date">{{ post.date | date: "%Y-%m-%d" }}</span></li>
    {% endfor %}
  </ul>
</details>
{% endif %}

---

Readers can comment on a post anonymously, with a nickname, or with a Google account. [Comment privacy]({{ '/comments/privacy/' | relative_url }})
