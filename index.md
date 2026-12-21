---
# Feel free to add content and custom Front Matter to this file.
# To modify the layout, see https://jekyllrb.com/docs/themes/#overriding-theme-defaults

layout: page
title: Analogue Pocket
---
The [Analogue Pocket](https://www.analogue.co/pocket) is a multi-video-game-system portable handheld designed and built by [Analogue](https://www.analogue.co).

## Latest Releases

{% assign carousel_slides = 10 %}
<div id="carousel-latest-release" class="carousel slide carousel-fade" data-bs-ride="carousel">
  <div class="carousel-indicators">
    {%- for i in (1..carousel_slides) -%}
      <button type="button" data-bs-target="#carousel-latest-release" data-bs-slide-to="{{ forloop.index0 }}" class="{% if forloop.first %}active{% endif %}" aria-current="{% if forloop.first %}true{% endif %}" aria-label="Slide {{ forloop.index }}"></button>
    {%- endfor -%}
  </div>
  <div class="carousel-inner">
  {%- assign core_groups = site.data.cores | group_by_exp: "item", "item[1].releases.last.date | date: '%Y-%m-%d'" | sort_natural: "name" | reverse -%}
  {%- assign slide_count = 0 -%}
  {%- for core_group in core_groups -%}
    {%- for item in core_group.items -%}
      {%- if slide_count < carousel_slides -%}
        {%- assign core = item[1] -%}
        {%- assign release = item[1].releases | last -%}
        {%- assign platform_id = release.core.metadata.platform_ids | first -%}
        {%- assign platform = site.data.platforms[platform_id] -%}
        <div class="carousel-item {% if slide_count == 0 %}active{% endif %}">
          {% capture platform_url %}/categories/{{ platform.category | slugify }}/{{ platform_id }}{% endcapture %}
          <a href="{{ platform_url | relative_url }}"><img src="{{ platform_id | prepend: '/assets/images/platforms/' | append: '.png' | relative_url }}" class="d-block w-100" alt="{{ platform.name }}"></a>
          <div class="carousel-caption d-none d-md-block">
            <h5><span class="bg-dark bg-opacity-50 text-white rounded p-1">{{ platform.name }}</span></h5>
            <p><span class="bg-dark bg-opacity-50 text-white rounded p-1">{{ release.core.metadata.description }}</span></p>
          </div>
        </div>
        {%- assign slide_count = slide_count | plus: 1 -%}
      {%- endif -%}
    {%- endfor -%}
  {%- endfor -%}  
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carousel-latest-release" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carousel-latest-release" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
