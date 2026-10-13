---
permalink: /
title: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am currently an MSR (MS in Robotics) student at [Carnegie Mellon University](https://www.cmu.edu/), advised by [Prof. Deva Ramanan](https://www.cs.cmu.edu/~deva/). 
Before that, I obtained my Bachelor of Science degree in Computer Science and Mathematics at [The Hong Kong University of Science and Technology](https://hkust.edu.hk/), where I worked with [Prof. Chi-Keung Tang](https://cse.hkust.edu.hk/~cktang/bio.html) and [Prof. Yu-Wing Tai](https://yuwingtai.github.io/).

My research aims to build AI systems that understand the physical world and act within it. Recently, I have been adapting pretrained video diffusion models for 3D vision tasks such as novel view synthesis and 3D reconstruction.

I am actively looking for researcher / Ph.D. opportunities.

# News

<ul class="news-list">
  <li><span class="news-date">Jun 2026</span><span><a href="https://frame-crafter.github.io/">FrameCrafter</a> is accepted to <b>ECCV 2026</b>.</span></li>
  <li><span class="news-date">Aug 2025</span><span>Started my MSR at Carnegie Mellon University, advised by Prof. Deva Ramanan.</span></li>
  <li><span class="news-date">Jul 2025</span><span>Received the HKUST Academic Achievement Medal.</span></li>
  <li><span class="news-date">Jun 2025</span><span>Won the Champion of the Best Final Year Project Award, HKUST CSE.</span></li>
  <li><span class="news-date">Jan 2025</span><span><a href="https://knoxzhao.github.io/Motion-Agent/">Motion-Agent</a> is accepted to <b>ICLR 2025</b>.</span></li>
</ul>

# Research

{% if site.publication_category %}
  {% assign groups_shown = 0 %}
  {% for category in site.publication_category %}
    {% assign title_shown = false %}
    {% for post in site.publications reversed %}
      {% if post.category != category[0] %}
        {% continue %}
      {% endif %}
      {% unless title_shown %}
{% if groups_shown > 0 %}
<hr class="pub-group-sep">
{% endif %}
        {% assign groups_shown = groups_shown | plus: 1 %}
        {% assign title_shown = true %}
      {% endunless %}
      {% include archive-single.html %}
    {% endfor %}
  {% endfor %}
{% else %}
  {% for post in site.publications reversed %}
    {% include archive-single.html %}
  {% endfor %}
{% endif %}
