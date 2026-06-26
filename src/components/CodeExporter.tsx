import React, { useState } from "react";
import { LandingPageData } from "../types";
import { Clipboard, Check, Download, AlertCircle, FileCode, CheckCircle2 } from "lucide-react";

interface CodeExporterProps {
  data: LandingPageData;
}

export default function CodeExporter({ data }: CodeExporterProps) {
  const [activeTab, setActiveTab] = useState<string>("hero");
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateHeroLiquid = () => {
    return `{% comment %}
  Shopify Section: Adjustable Scrub Brush Hero
  Generated dynamically by Shopify Landing Page Architect
{% endcomment %}

<section id="shopify-section-{{ section.id }}" class="shopify-section-hero py-12 px-4 md:px-8 max-w-7xl mx-auto" style="background-color: {{ section.settings.bg_color }};">
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
    <!-- Left: Gallery -->
    <div class="space-y-4">
      <div class="relative overflow-hidden rounded-2xl border border-stone-200 bg-white aspect-square">
        <img id="main-product-image" src="{{ section.settings.primary_image | default: '${data.product_hero.primary_image}' }}" class="w-full h-full object-cover" alt="{{ section.settings.title }}">
        {% if section.settings.discount_text != blank %}
          <span class="absolute top-4 left-4 bg-red-600 text-white font-display text-xs font-bold px-3 py-1.5 rounded-full tracking-wider">{{ section.settings.discount_text }}</span>
        {% endif %}
      </div>
      
      <!-- Thumbnails -->
      <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {% for block in section.blocks %}
          {% if block.type == 'gallery_image' %}
            <button class="w-20 h-20 rounded-xl overflow-hidden border border-stone-200 hover:border-amber-500 transition-all flex-shrink-0 thumbnail-btn" data-image="{{ block.settings.image | img_url: 'master' }}">
              <img src="{{ block.settings.image | img_url: '200x200' }}" class="w-full h-full object-cover" alt="Thumbnail">
            </button>
          {% endif %}
        {% endfor %}
      </div>
    </div>

    <!-- Right: Content -->
    <div class="flex flex-col justify-center space-y-6">
      <div class="space-y-2">
        <div class="flex items-center gap-2">
          <div class="flex text-amber-400">
            {% for i in (1..5) %}
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            {% endfor %}
          </div>
          <span class="text-xs text-stone-500 font-medium">Rated {{ section.settings.rating }} / 5 by {{ section.settings.reviews_count }} customers</span>
        </div>
        
        <h1 class="text-3xl md:text-4xl font-display font-bold text-stone-900 tracking-tight">{{ section.settings.title }}</h1>
        <span class="inline-block bg-amber-50 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">{{ section.settings.badge_text }}</span>
      </div>

      <p class="text-stone-600 text-sm leading-relaxed">{{ section.settings.short_description }}</p>

      <!-- Key Bullets -->
      <div class="grid grid-cols-2 gap-3">
        {% for bullet in section.settings.bullets_array %}
          <div class="flex items-center gap-2 text-stone-700 text-sm">
            <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
            <span>{{ bullet }}</span>
          </div>
        {% endfor %}
      </div>

      <!-- Pricing -->
      <div class="flex items-baseline gap-4 py-2 border-y border-stone-100">
        <span class="text-3xl font-display font-bold text-stone-950">\${{ section.settings.price }}</span>
        <span class="text-lg text-stone-400 line-through">\${{ section.settings.compare_at_price }}</span>
        <span class="bg-red-50 text-red-600 font-display text-xs font-bold px-2 py-1 rounded">{{ section.settings.discount_text }}</span>
      </div>

      <!-- Form & Add to Cart -->
      {% form 'product', product, class: 'space-y-4' %}
        <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
        
        <div class="flex gap-4">
          <!-- Quantity -->
          <div class="flex items-center border border-stone-200 rounded-xl bg-stone-50 overflow-hidden">
            <button type="button" class="px-3 py-2 text-stone-500 hover:bg-stone-100 qty-minus">-</button>
            <input type="number" name="quantity" value="1" min="1" class="w-12 text-center bg-transparent text-sm font-semibold border-none focus:outline-none">
            <button type="button" class="px-3 py-2 text-stone-500 hover:bg-stone-100 qty-plus">+</button>
          </div>

          <!-- CTA -->
          <button type="submit" class="flex-1 bg-[#FFC928] hover:bg-[#e0b020] text-stone-950 font-display font-bold py-3.5 px-8 rounded-xl transition-all shadow-md shadow-amber-100 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            {{ section.settings.cta_text }}
          </button>
        </div>
      {% endform %}

      <!-- Trust Badges -->
      <div class="flex justify-between items-center text-xs text-stone-500 border-t border-stone-100 pt-4">
        <span class="flex items-center gap-1.5"><svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>{{ section.settings.trust_1 }}</span>
        <span class="flex items-center gap-1.5"><svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>{{ section.settings.trust_2 }}</span>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Adjustable Scrub Hero",
  "settings": [
    { "type": "color", "id": "bg_color", "label": "Background Color", "default": "#ffffff" },
    { "type": "text", "id": "title", "label": "Title", "default": "${data.product_hero.title}" },
    { "type": "text", "id": "badge_text", "label": "Pill Badge", "default": "${data.product_hero.badge_text}" },
    { "type": "text", "id": "rating", "label": "Rating Score", "default": "${data.product_hero.rating}" },
    { "type": "text", "id": "reviews_count", "label": "Reviews Total", "default": "${data.product_hero.reviews_count}" },
    { "type": "textarea", "id": "short_description", "label": "Short Description", "default": "Keep your back comfortable by reaching tough corners with the long, sturdy handle." },
    { "type": "text", "id": "price", "label": "Price", "default": "${data.product_hero.price}" },
    { "type": "text", "id": "compare_at_price", "label": "Compare at Price", "default": "${data.product_hero.compare_at_price}" },
    { "type": "text", "id": "discount_text", "label": "Discount Text", "default": "${data.product_hero.discount_badge_text}" },
    { "type": "image_picker", "id": "primary_image", "label": "Primary Image" },
    { "type": "text", "id": "cta_text", "label": "CTA Label", "default": "${data.product_hero.cta_text}" },
    { "type": "text", "id": "trust_1", "label": "Trust Badge 1", "default": "${data.product_hero.trust_badge_text_1}" },
    { "type": "text", "id": "trust_2", "label": "Trust Badge 2", "default": "${data.product_hero.trust_badge_text_2}" }
  ],
  "blocks": [
    {
      "type": "gallery_image",
      "name": "Gallery Image",
      "settings": [
        { "type": "image_picker", "id": "image", "label": "Image" }
      ]
    }
  ],
  "presets": [
    {
      "name": "Adjustable Scrub Hero",
      "blocks": []
    }
  ]
}
{% endschema %}
`;
  };

  const generateBenefitsLiquid = () => {
    return `{% comment %}
  Shopify Section: Premium Benefits Timeline
  Generated dynamically by Shopify Landing Page Architect
{% endcomment %}

<section id="shopify-section-{{ section.id }}" class="py-16 px-4 md:px-8" style="background-color: {{ section.settings.bg_color }};">
  <div class="max-w-7xl mx-auto">
    <div class="text-center max-w-2xl mx-auto mb-12">
      <span class="text-xs uppercase tracking-widest font-display font-semibold text-stone-400 block mb-2">{{ section.settings.label }}</span>
      <h2 class="text-3xl md:text-4xl font-serif font-bold text-stone-900 tracking-tight leading-tight">{{ section.settings.heading }}</h2>
      <p class="text-stone-500 mt-2 text-sm">{{ section.settings.description }}</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <!-- Left Image -->
      <div class="rounded-2xl overflow-hidden border border-stone-200 shadow-sm bg-stone-100 aspect-square">
        <img src="{{ section.settings.lifestyle_image | default: '${data.benefits.left_image}' }}" class="w-full h-full object-cover" alt="Lifestyle representation">
      </div>

      <!-- Right Timeline Weeks -->
      <div class="space-y-4">
        {% for block in section.blocks %}
          {% if block.type == 'timeline_week' %}
            <div class="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-xs hover:shadow-sm transition-all">
              <span class="inline-block bg-amber-50 text-amber-800 text-2xs font-bold font-display px-2.5 py-0.5 rounded-full mb-2 uppercase tracking-wider">{{ block.settings.week_label }}</span>
              <h3 class="text-md font-display font-bold text-stone-900 mb-1">{{ block.settings.title }}</h3>
              <p class="text-xs text-stone-500 leading-relaxed">{{ block.settings.description }}</p>
            </div>
          {% endif %}
        {% endfor %}
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Premium Benefits Timeline",
  "settings": [
    { "type": "color", "id": "bg_color", "label": "Background Color", "default": "#FFF8EC" },
    { "type": "text", "id": "label", "label": "Small Label", "default": "${data.benefits.label}" },
    { "type": "text", "id": "heading", "label": "Heading", "default": "${data.benefits.heading}" },
    { "type": "textarea", "id": "description", "label": "Description", "default": "${data.benefits.description}" },
    { "type": "image_picker", "id": "lifestyle_image", "label": "Lifestyle Image" }
  ],
  "blocks": [
    {
      "type": "timeline_week",
      "name": "Timeline Week",
      "settings": [
        { "type": "text", "id": "week_label", "label": "Week Label", "default": "Week 1" },
        { "type": "text", "id": "title", "label": "Week Title", "default": "Standing Tall" },
        { "type": "textarea", "id": "description", "label": "Week Description" }
      ]
    }
  ],
  "presets": [
    {
      "name": "Premium Benefits Timeline",
      "blocks": [
        { "type": "timeline_week", "settings": { "week_label": "Week 1", "title": "Standing Tall Again", "description": "Notice how you can clean the deepest corners while keeping your back completely upright and relaxed." } },
        { "type": "timeline_week", "settings": { "week_label": "Week 2", "title": "A New Way Home", "description": "Moving through your chores becomes a gentle rhythm instead of a struggle against tight spaces and awkward angles." } }
      ]
    }
  ]
}
{% endschema %}
`;
  };

  const generateComparisonLiquid = () => {
    return `{% comment %}
  Shopify Section: Premium Comparison Table
  Generated dynamically by Shopify Landing Page Architect
{% endcomment %}

<section id="shopify-section-{{ section.id }}" class="py-16 px-4 md:px-8 bg-[#FFF8EC]">
  <div class="max-w-7xl mx-auto">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <!-- Left Column -->
      <div class="space-y-4 max-w-lg">
        <h2 class="text-3xl md:text-4xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
          {{ section.settings.heading }}
        </h2>
        <p class="text-stone-600 text-sm leading-relaxed">
          {{ section.settings.subheading }}
        </p>
      </div>

      <!-- Right Column: Comparison Table -->
      <div class="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-stone-50 text-stone-800 text-2xs uppercase tracking-wider font-display font-semibold border-b border-stone-200">
              <th class="p-4">Feature</th>
              <th class="p-4 text-center bg-amber-50/50 text-stone-950 font-bold border-x border-stone-100">{{ section.settings.ours_label }}</th>
              <th class="p-4 text-center text-stone-500">{{ section.settings.others_label }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-100 text-xs">
            {% for block in section.blocks %}
              {% if block.type == 'comparison_row' %}
                <tr class="hover:bg-stone-50/30 transition-all">
                  <td class="p-4 font-medium text-stone-700">{{ block.settings.feature_name }}</td>
                  <td class="p-4 text-center bg-amber-50/20 border-x border-stone-100 font-bold">
                    {% if block.settings.ours_check %}
                      <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-50 text-green-600 font-bold">✓</span>
                    {% else %}
                      <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50 text-red-500 font-bold">✕</span>
                    {% endif %}
                  </td>
                  <td class="p-4 text-center text-stone-500">
                    {% if block.settings.others_check %}
                      <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-50 text-green-600 font-bold">✓</span>
                    {% else %}
                      <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50 text-red-500 font-bold">✕</span>
                    {% endif %}
                  </td>
                </tr>
              {% endif %}
            {% endfor %}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Comparison Table",
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "${data.comparison_table.heading}" },
    { "type": "textarea", "id": "subheading", "label": "Subheading", "default": "${data.comparison_table.subheading}" },
    { "type": "text", "id": "ours_label", "label": "Our Brand Label", "default": "${data.comparison_table.ours_label}" },
    { "type": "text", "id": "others_label", "label": "Others Label", "default": "${data.comparison_table.others_label}" }
  ],
  "blocks": [
    {
      "type": "comparison_row",
      "name": "Comparison Row",
      "settings": [
        { "type": "text", "id": "feature_name", "label": "Feature Name", "default": "Value/Metric" },
        { "type": "checkbox", "id": "ours_check", "label": "Ours has this?", "default": true },
        { "type": "checkbox", "id": "others_check", "label": "Others has this?", "default": false }
      ]
    }
  ],
  "presets": [
    {
      "name": "Comparison Table",
      "blocks": [
        { "type": "comparison_row", "settings": { "feature_name": "Back Relief", "ours_check": true, "others_check": false } },
        { "type": "comparison_row", "settings": { "feature_name": "Extended Reach", "ours_check": true, "others_check": false } }
      ]
    }
  ]
}
{% endschema %}
`;
  };

  const generateFaqLiquid = () => {
    return `{% comment %}
  Shopify Section: Premium FAQ Accordion
  Generated dynamically by Shopify Landing Page Architect
{% endcomment %}

<section id="shopify-section-{{ section.id }}" class="py-16 px-4 md:px-8 bg-[#FAF6F0]">
  <div class="max-w-3xl mx-auto">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-serif font-bold text-stone-900">{{ section.settings.heading }}</h2>
    </div>

    <div class="space-y-4">
      {% for block in section.blocks %}
        {% if block.type == 'faq_item' %}
          <div class="bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all duration-300">
            <button class="w-full flex justify-between items-center p-6 text-left font-display font-semibold text-stone-900 hover:text-amber-600 transition-all cursor-pointer focus:outline-none" aria-expanded="false" onclick="toggleFaq(this)">
              <span>{{ block.settings.question }}</span>
              <svg class="w-5 h-5 text-stone-400 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300 ease-in-out">
              <div class="p-6 pt-0 text-stone-600 text-sm leading-relaxed border-t border-stone-50">
                {{ block.settings.answer }}
              </div>
            </div>
          </div>
        {% endif %}
      {% endfor %}
    </div>
  </div>
</section>

<script>
  function toggleFaq(button) {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !expanded);
    const content = button.nextElementSibling;
    const arrow = button.querySelector('svg');
    
    if (!expanded) {
      content.style.maxHeight = content.scrollHeight + 'px';
      arrow.classList.add('rotate-180');
    } else {
      content.style.maxHeight = '0px';
      arrow.classList.remove('rotate-180');
    }
  }
</script>

{% schema %}
{
  "name": "FAQ Accordion",
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "${data.faqs.heading}" }
  ],
  "blocks": [
    {
      "type": "faq_item",
      "name": "FAQ Item",
      "settings": [
        { "type": "text", "id": "question", "label": "Question", "default": "Ask a question?" },
        { "type": "textarea", "id": "answer", "label": "Answer", "default": "Provide an answer." }
      ]
    }
  ],
  "presets": [
    {
      "name": "FAQ Accordion",
      "blocks": []
    }
  ]
}
{% endschema %}
`;
  };

  const getActiveCode = () => {
    switch (activeTab) {
      case "hero":
        return generateHeroLiquid();
      case "benefits":
        return generateBenefitsLiquid();
      case "comparison":
        return generateComparisonLiquid();
      case "faq":
        return generateFaqLiquid();
      default:
        return "";
    }
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl h-full flex flex-col">
      {/* Exporter Header */}
      <div className="p-4 border-b border-stone-800 bg-stone-950 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
            <FileCode className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-white text-sm">Shopify Liquid Generator</h3>
            <p className="text-2xs text-stone-400 mt-0.5">Copy sections directly into your Shopify 2.0 Theme Editor</p>
          </div>
        </div>
        
        <button
          onClick={() => handleCopy(getActiveCode())}
          className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-display font-bold py-2 px-4 rounded-xl text-xs transition-all shadow-md shadow-amber-500/10 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copied Code!</span>
            </>
          ) : (
            <>
              <Clipboard className="w-4 h-4" />
              <span>Copy Section Code</span>
            </>
          )}
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex bg-stone-950/40 p-1 border-b border-stone-800 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab("hero")}
          className={`px-4 py-2.5 text-xs font-display font-medium rounded-xl whitespace-nowrap transition-all ${
            activeTab === "hero" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-200"
          }`}
        >
          🛒 1. Sticky Hero
        </button>
        <button
          onClick={() => setActiveTab("benefits")}
          className={`px-4 py-2.5 text-xs font-display font-medium rounded-xl whitespace-nowrap transition-all ${
            activeTab === "benefits" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-200"
          }`}
        >
          🌱 2. Benefits
        </button>
        <button
          onClick={() => setActiveTab("comparison")}
          className={`px-4 py-2.5 text-xs font-display font-medium rounded-xl whitespace-nowrap transition-all ${
            activeTab === "comparison" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-200"
          }`}
        >
          📊 9. Comparison Table
        </button>
        <button
          onClick={() => setActiveTab("faq")}
          className={`px-4 py-2.5 text-xs font-display font-medium rounded-xl whitespace-nowrap transition-all ${
            activeTab === "faq" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-200"
          }`}
        >
          ❓ 10. FAQ Accordion
        </button>
      </div>

      {/* Code Area */}
      <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] leading-relaxed text-stone-300 bg-stone-950 select-text max-h-[450px]">
        <pre className="whitespace-pre-wrap">{getActiveCode()}</pre>
      </div>

      {/* Instructions Footer */}
      <div className="p-4 bg-stone-950/80 border-t border-stone-800 flex items-start gap-2.5 text-2xs text-stone-400">
        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-stone-300">How to use this code in Shopify:</p>
          <ol className="list-decimal list-inside space-y-0.5 pl-1">
            <li>Open your Shopify Admin &gt; Online Store &gt; Themes.</li>
            <li>Click "..." (Actions) &gt; Edit Code next to your active theme.</li>
            <li>Under the <strong>Sections</strong> directory, click "Add a new section".</li>
            <li>Name it (e.g., <code className="text-amber-500 font-mono">adjustable-scrub-hero</code>), paste this code, and Save.</li>
            <li>Go to "Customize Theme" to add it onto any page dynamically!</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
