---
# Feel free to add content and custom Front Matter to this file.
# To modify the layout, see https://jekyllrb.com/docs/themes/#overriding-theme-defaults

layout: page
title: Analogue Pocket
---

The [Analogue Pocket](https://www.analogue.co/pocket) is a multi-video-game-system portable handheld designed and built by [Analogue](https://www.analogue.co).

<h2 class="mt-5">Latest Releases</h2>

{%- assign releases = "" | split: "" -%}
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
    {%- if forloop.index > carousel_slides -%}
      {%- break -%}
    {%- endif -%}
    {%- assign platform_id = release.core.metadata.platform_ids | first -%}
    {%- assign platform = site.data.platforms[platform_id] -%}
    <div class="carousel-item {% if forloop.first %}active{% endif %}">
      {% capture platform_url %}/categories/{{ platform.category | slugify }}/{{ platform_id }}{% endcapture %}
      {% capture platform_image %}/assets/images/platforms/{{ platform_id }}.png{% endcapture %}
      {%- assign image_exists = site.static_files | where: "path", platform_image | first -%}
      {%- unless image_exists -%}
        {%- assign platform_image = "/assets/images/platforms/default.png" -%}
      {%- endunless -%}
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

<h2 class="mt-5 pb-2 border-bottom">Features</h2>
<div class="row g-4 py-5 row-cols-1 row-cols-lg-2">
  <div class="col d-flex align-items-start">
    <div class="icon-square text-body-emphasis bg-body-secondary d-inline-flex align-items-center justify-content-center fs-4 flex-shrink-0 me-3">
      <svg class="bi" width="1em" height="1em" aria-hidden="true"><use xlink:href="#grid-fill"></use></svg>
    </div>
    <div>
      <h3 class="fs-2 text-body-emphasis">Categories</h3>
      <p>Explore the different platform categories supported by the Analogue Pocket, from classic handhelds to home consoles and arcade systems. Browse categories to discover which gaming platforms are available and the cores associated with each.</p>
      <a href="{{ '/categories' | relative_url }}" class="btn btn-primary">Browse</a>
    </div>
  </div>
  <div class="col d-flex align-items-start">
    <div class="icon-square text-body-emphasis bg-body-secondary d-inline-flex align-items-center justify-content-center fs-4 flex-shrink-0 me-3">
      <svg class="bi" width="1em" height="1em" aria-hidden="true"><use xlink:href="#list"></use></svg>
    </div>
    <div>
      <h3 class="fs-2 text-body-emphasis">Cores</h3>
      <p>Browse a centralized list of available FPGA cores for the Analogue Pocket, including supported systems and core details. Easily discover new cores and access their downloads to expand your gaming library.</p>
      <a href="{{ '/cores' | relative_url }}" class="btn btn-primary">Browse</a>
    </div>
  </div>
</div>
