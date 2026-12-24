---
layout: page
title: Cores
categories: ["Analogue Pocket"]
---

<div class="table-responsive">
  <table id="table-cores" class="table table-striped table-hover">
    <thead>
      <tr>
        <th>Platform</th>
        <th>Category</th>
        <th>Author</th>
        <th>Version</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
    {%- assign releases = "" | split: "" -%}
    {%- for core in site.data.cores -%}
      {%- assign releases = releases | push: core[1].releases.last -%}
    {%- endfor -%}
    {%- assign releases = releases | sort: "date" | reverse -%}
    {%- assign date_format = site.bootstrap.date_format | default: '%b %-d, %Y' -%}
    {%- for release in releases -%}
      {% capture core_id %}{{ release.core.metadata.author }}.{{ release.core.metadata.shortname }}{% endcapture %}
      {%- assign core_hash = core_id | remove: '.' | replace: ' ', '_' -%}
      {%- assign core = site.data.cores[core_hash] -%}
      {%- assign platform_id = release.core.metadata.platform_ids | first -%}
      {%- assign platform = site.data.platforms[platform_id] -%}
      <tr class="d-table-row">
        {% capture category_url %}/categories/{{ platform.category | slugify }}{% endcapture %}
        {% capture platform_url %}{{ category_url }}/{{ platform_id }}{% endcapture %}
        <td><a href="{{ platform_url | relative_url }}"><span class="me-2">{{ platform.name }}</span></a>{%- if release.requires_license -%}<i class="bi bi-lock-fill" data-bs-toggle="tooltip" data-bs-title="License Required"></i>{%- endif -%}</td>
        <td><a href="{{ category_url | relative_url }}">{{ platform.category }}</a></td>
        <td><a href="{{ core.repository.html_url }}" target="_blank">{{ release.core.metadata.author }}</a></td>
        <td><a href="{{ release.download_url }}">{{ release.core.metadata.version }}</a></td>
        <td data-order="{{ release.date | date_to_xmlschema }}">{{ release.date | date: date_format }}</td>
      </tr>
    {%- endfor -%}
    </tbody>
  </table>
</div>
