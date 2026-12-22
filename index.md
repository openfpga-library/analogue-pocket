---
# Feel free to add content and custom Front Matter to this file.
# To modify the layout, see https://jekyllrb.com/docs/themes/#overriding-theme-defaults

layout: page
title: Analogue Pocket
---
The [Analogue Pocket](https://www.analogue.co/pocket) is a multi-video-game-system portable handheld designed and built by [Analogue](https://www.analogue.co).

## Latest Releases

{% assign releases = "" | split: "" %}
{%- for core in site.data.cores -%}
  {%- assign releases = releases | push: core[1].releases.last -%}
{%- endfor -%}
{%- assign releases = releases | sort: "date" | reverse -%}
{%- assign carousel_slides = releases.size | at_most: 10 -%}
<div id="carousel-latest-release" class="carousel slide carousel-fade" data-bs-ride="carousel">
  <div class="carousel-indicators">
    {%- for i in (1..carousel_slides) -%}
      <button type="button" data-bs-target="#carousel-latest-release" data-bs-slide-to="{{ forloop.index0 }}" class="{% if forloop.first %}active{% endif %}" aria-current="{% if forloop.first %}true{% endif %}" aria-label="Slide {{ forloop.index }}"></button>
    {%- endfor -%}
  </div>
  <div class="carousel-inner">  
  {%- for release in releases -%}  
    {%- if forloop.index1 > carousel_slides -%}
      {%- break -%}
    {%- endif -%}
    {%- assign platform_id = release.core.metadata.platform_ids | first -%}
    {%- assign platform = site.data.platforms[platform_id] -%}
    <div class="carousel-item {% if forloop.first %}active{% endif %}">
      {% capture platform_url %}/categories/{{ platform.category | slugify }}/{{ platform_id }}{% endcapture %}
      {% capture platform_image %}/assets/images/platforms/{{ platform_id }}.png{% endcapture %}
      <a href="{{ platform_url | relative_url }}"><img src="{{ platform_image | relative_url }}" class="d-block w-100" alt="{{ platform.name }}"></a>
      <div class="carousel-caption d-none d-md-block">
        <h5><span class="bg-dark bg-opacity-50 text-white rounded p-1">{{ platform.name }}</span></h5>
        <p><span class="bg-dark bg-opacity-50 text-white rounded p-1">{{ release.core.metadata.description }}</span></p>
      </div>
    </div>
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
