---
layout: page
title: Cores
categories: ["Analogue Pocket"]
---
<div class="table-responsive">
  <table class="table table-striped table-hover">
    <thead>
      <tr>
        <th>Platform</th>
        <th>Category</th>
        <th>Author</th>
        <th>Version</th>
        <th>Date</th>
      </tr>
    </thead>
    {%- assign date_format = site.bootstrap.date_format | default: '%b %-d, %Y' -%}
    {%- assign core_groups = site.data.cores | group_by_exp: "item", "item[1].releases.last.date | date: '%Y-%m-%d'" | sort: "name" | reverse -%}
    {%- for core_group in core_groups -%}    
    <tbody class="table-group-divider">
      <tr class="table-secondary">
        <td colspan="5" scope="colgroup">{{ core_group.name | date: date_format }}</td>
      </tr>
      {%- for item in core_group.items -%}
        {%- assign core = item[1] -%}
        {%- assign release = core.releases | last -%}
        {%- if release -%}
          {%- assign platform_id = release.core.metadata.platform_ids | first -%}
          {%- assign platform = site.data.platforms[platform_id] -%}
          <tr id="{{ core.id }}" class="d-table-row">
            <td><a href="{{ core.repository.html_url }}"><span class="me-2">{{ platform.name }}</span></a>{%- if release.requires_license -%}<i class="bi bi-lock-fill" data-bs-toggle="tooltip" data-bs-title="License Required"></i>{%- endif -%}</td>
            {% capture category_url %}/categories/{{ platform.category | slugify }}/{% endcapture %}
            <td><a href="{{ category_url | relative_url }}">{{ platform.category }}</a></td>
            <td>{{ release.core.metadata.author }}</td>
            <td><a href="{{ release.download_url }}">{{ release.core.metadata.version }}</a></td>
            <td>{{ core_group.name | date: date_format }}</td>
          </tr>
        {%- endif -%}
      {%- endfor -%}
    </tbody>
    {%- endfor -%}
  </table>
</div>
