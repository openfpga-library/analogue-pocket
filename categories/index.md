---
# Feel free to add content and custom Front Matter to this file.
# To modify the layout, see https://jekyllrb.com/docs/themes/#overriding-theme-defaults

layout: page
title: Categories
categories: ["Analogue Pocket"]
---

<div class="row g-3 mb-3">
  <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
    {%- assign date_format = site.bootstrap.date_format | default: '%b %-d, %Y' -%}

    {%- assign releases = "" | split: "" -%}
    {%- for core in site.data.cores -%}
      {%- assign releases = releases | push: core[1].releases.last -%}
    {%- endfor -%}
    {%- assign releases = releases | sort: "date" | reverse -%}

    {%- assign platform_ids = "" | split: "" -%}
    {%- for release in releases -%}
      {%- assign platform_ids = platform_ids | concat: release.core.metadata.platform_ids -%}
    {%- endfor -%}
    {%- assign platform_ids = platform_ids | uniq -%}

    {%- assign platforms = "" | split: "" -%}
    {%- for platform in site.data.platforms -%}
      {%- if platform_ids contains platform[0] -%}
        {%- assign platforms = platforms | push: platform -%}
      {%- endif -%}
    {%- endfor -%}

    {%- assign category_platforms = platforms | group_by_exp: "item", "item[1].category" | sort: "name" -%}
    {%- for category_platform in category_platforms -%}
      {%- assign category = category_platform.name -%}

      {%- assign latest_date = "" -%}
      {%- assign latest_platform = "" -%}

      {%- for platform in category_platform.items -%}
        {%- assign platform_id = platform[0] -%}

        {%- assign latest_release = releases | where_exp: "item", "item.core.metadata.platform_ids contains platform_id" | first -%}
        {%- assign release_date = latest_release.date | date_to_xmlschema -%}
        {%- if release_date > latest_date -%}
          {%- assign latest_date = release_date -%}
          {%- assign latest_platform = platform_id -%}
        {%- endif -%}
      {%- endfor -%}

      {%- assign platform_count = category_platform.items | size -%}

      <div class="col d-block">
        <div class="card h-100">
          {% capture platform_image %}/assets/images/platforms/{{ latest_platform }}.png{% endcapture %}
          {%- assign image_exists = site.static_files | where: "path", platform_image | first -%}
          {%- unless image_exists -%}
            {%- assign platform_image = "/assets/images/platforms/default.png" -%}
          {%- endunless -%}
          <img src="{{ platform_image | relative_url }}" class="card-img-top" alt="{{ category }}">
          <div class="card-body">
            <h5 class="card-title">{{ category }}</h5>
            {% capture category_url %}/categories/{{ category | slugify }}{% endcapture %}
            <a href="{{ category_url | relative_url }}" class="btn btn-outline-secondary">Platforms <span class="badge text-bg-primary">{{ platform_count }}</span></a>
          </div>
          <div class="card-footer">
            <small class="text-body-secondary">Last updated {{ latest_date | date: date_format }}</small>
          </div>
        </div>
      </div>
    {%- endfor -%}
  </div>
</div>
