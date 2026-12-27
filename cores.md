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
    {%- assign date_format = site.bootstrap.date_format | default: '%b %-d, %Y' -%}
    {%- include sorted_cores.html -%}
    {%- for core in sorted_cores -%}
      {%- assign repository_path = core.repository_key | split: '/' -%}
      {%- assign repository_owner_key = repository_path | first -%}
      {%- assign repository_name_key = repository_path | last | replace: '.', '' -%}
      {%- assign repository_owner = site.data.repositories[repository_owner_key] -%}
      {%- assign repository = repository_owner[repository_name_key] -%}
      {%- assign platform_id = core.platform_ids | first -%}
      {%- assign platform = site.data.platforms[platform_id] -%}
      <tr class="d-table-row">
        {% capture category_url %}/categories/{{ platform.category | slugify }}{% endcapture %}
        {% capture platform_url %}{{ category_url }}/{{ platform_id }}{% endcapture %}
        <td><a href="{{ platform_url | relative_url }}"><span class="me-2">{{ platform.name }}</span></a>{%- if core.requires_license -%}<i class="bi bi-lock-fill" data-bs-toggle="tooltip" data-bs-title="License Required"></i>{%- endif -%}</td>
        <td><a href="{{ category_url | relative_url }}">{{ platform.category }}</a></td>
        <td><a href="{{ repository.html_url }}" target="_blank">{{ core.author }}</a></td>
        <td><a href="{{ core.download_url }}">{{ core.version }}</a></td>
        <td data-order="{{ core.date | date_to_xmlschema }}">{{ core.date | date: date_format }}</td>
      </tr>
    {%- endfor -%}
    </tbody>
  </table>
</div>
