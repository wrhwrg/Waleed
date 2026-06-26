import React, { useState } from "react";
import { LandingPageData, ShortBullet, VideoThumb, BenefitWeek, CustomerReviewItem, DimensionBullet, StatItem, FeatureGridItem, StepItem, ComparisonRow, FAQItem, RecommendedProductItem } from "../types";
import { Settings, Image, Plus, Trash2, ArrowRight, Eye, Sparkles } from "lucide-react";

interface ShopifyCustomizerProps {
  data: LandingPageData;
  onChange: (newData: LandingPageData) => void;
}

export default function ShopifyCustomizer({ data, onChange }: ShopifyCustomizerProps) {
  const [activeSection, setActiveSection] = useState<string>("general");

  // Helper to update specific sub-structures
  const updateAnnouncement = (fields: Partial<LandingPageData["announcement_bar"]>) => {
    onChange({
      ...data,
      announcement_bar: { ...data.announcement_bar, ...fields }
    });
  };

  const updateHero = (fields: Partial<LandingPageData["product_hero"]>) => {
    onChange({
      ...data,
      product_hero: { ...data.product_hero, ...fields }
    });
  };

  const updateBenefits = (fields: Partial<LandingPageData["benefits"]>) => {
    onChange({
      ...data,
      benefits: { ...data.benefits, ...fields }
    });
  };

  const updateReviews = (fields: Partial<LandingPageData["reviews"]>) => {
    onChange({
      ...data,
      reviews: { ...data.reviews, ...fields }
    });
  };

  const updateDimensions = (fields: Partial<LandingPageData["dimensions_features"]>) => {
    onChange({
      ...data,
      dimensions_features: { ...data.dimensions_features, ...fields }
    });
  };

  const updateProblemSolution = (fields: Partial<LandingPageData["problem_solution"]>) => {
    onChange({
      ...data,
      problem_solution: { ...data.problem_solution, ...fields }
    });
  };

  const updateFeaturesGrid = (fields: Partial<LandingPageData["features_grid"]>) => {
    onChange({
      ...data,
      features_grid: { ...data.features_grid, ...fields }
    });
  };

  const updateHowItWorks = (fields: Partial<LandingPageData["how_it_works"]>) => {
    onChange({
      ...data,
      how_it_works: { ...data.how_it_works, ...fields }
    });
  };

  const updateComparison = (fields: Partial<LandingPageData["comparison_table"]>) => {
    onChange({
      ...data,
      comparison_table: { ...data.comparison_table, ...fields }
    });
  };

  const updateFaqs = (fields: Partial<LandingPageData["faqs"]>) => {
    onChange({
      ...data,
      faqs: { ...data.faqs, ...fields }
    });
  };

  const updateGuarantee = (fields: Partial<LandingPageData["guarantee"]>) => {
    onChange({
      ...data,
      guarantee: { ...data.guarantee, ...fields }
    });
  };

  const updateRecommended = (fields: Partial<LandingPageData["recommended_products"]>) => {
    onChange({
      ...data,
      recommended_products: { ...data.recommended_products, ...fields }
    });
  };

  return (
    <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm h-full flex flex-col">
      {/* Customizer Sidebar Header */}
      <div className="p-4 border-b border-stone-100 bg-stone-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-amber-500 animate-spin-slow" />
          <div>
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Shopify Theme Editor</span>
            <h2 className="font-display font-bold text-stone-800 text-sm leading-none">Customizer Simulator</h2>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold font-display px-2 py-1 rounded-full border border-emerald-100">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Live Sync
        </div>
      </div>

      {/* Accordion List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 max-h-[580px]">
        {/* 1. Announcement Bar */}
        <div className="border border-stone-150 rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveSection(activeSection === "announcement" ? "" : "announcement")}
            className="w-full flex justify-between items-center p-3.5 bg-stone-50/50 hover:bg-stone-50 text-left font-display font-semibold text-xs text-stone-700 focus:outline-none cursor-pointer"
          >
            <span>📢 Announcement Bar</span>
            <span className="text-2xs text-stone-400">{data.announcement_bar.show ? "Active" : "Hidden"}</span>
          </button>
          {activeSection === "announcement" && (
            <div className="p-4 border-t border-stone-100 space-y-3.5 bg-white">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="show_announcement"
                  checked={data.announcement_bar.show}
                  onChange={(e) => updateAnnouncement({ show: e.target.checked })}
                  className="rounded text-amber-500 focus:ring-amber-500 border-stone-300 w-4 h-4"
                />
                <label htmlFor="show_announcement" className="text-xs font-medium text-stone-700">Show Announcement Bar</label>
              </div>
              <div>
                <label className="customizer-label">Announcement Text</label>
                <input
                  type="text"
                  value={data.announcement_bar.text}
                  onChange={(e) => updateAnnouncement({ text: e.target.value })}
                  className="customizer-input"
                />
              </div>
            </div>
          )}
        </div>

        {/* 2. Product Hero */}
        <div className="border border-stone-150 rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveSection(activeSection === "hero" ? "" : "hero")}
            className="w-full flex justify-between items-center p-3.5 bg-stone-50/50 hover:bg-stone-50 text-left font-display font-semibold text-xs text-stone-700 focus:outline-none cursor-pointer"
          >
            <span>🛍️ Sticky Product Hero</span>
            <span className="text-2xs text-stone-400">Section 1</span>
          </button>
          {activeSection === "hero" && (
            <div className="p-4 border-t border-stone-100 space-y-3.5 bg-white">
              <div>
                <label className="customizer-label">Product Title</label>
                <input
                  type="text"
                  value={data.product_hero.title}
                  onChange={(e) => updateHero({ title: e.target.value })}
                  className="customizer-input"
                />
              </div>
              <div>
                <label className="customizer-label">Promo Pill Badge</label>
                <input
                  type="text"
                  value={data.product_hero.badge_text}
                  onChange={(e) => updateHero({ badge_text: e.target.value })}
                  className="customizer-input"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="customizer-label">Base Price ($)</label>
                  <input
                    type="text"
                    value={data.product_hero.price}
                    onChange={(e) => updateHero({ price: e.target.value })}
                    className="customizer-input"
                  />
                </div>
                <div>
                  <label className="customizer-label">Compare-at ($)</label>
                  <input
                    type="text"
                    value={data.product_hero.compare_at_price}
                    onChange={(e) => updateHero({ compare_at_price: e.target.value })}
                    className="customizer-input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="customizer-label">Rating Score</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={data.product_hero.rating}
                    onChange={(e) => updateHero({ rating: parseFloat(e.target.value) || 5 })}
                    className="customizer-input"
                  />
                </div>
                <div>
                  <label className="customizer-label">Reviews Count</label>
                  <input
                    type="number"
                    value={data.product_hero.reviews_count}
                    onChange={(e) => updateHero({ reviews_count: parseInt(e.target.value) || 0 })}
                    className="customizer-input"
                  />
                </div>
              </div>
              <div>
                <label className="customizer-label">Primary Image URL</label>
                <input
                  type="text"
                  value={data.product_hero.primary_image}
                  onChange={(e) => updateHero({ primary_image: e.target.value })}
                  className="customizer-input text-xs"
                />
              </div>
              <div>
                <label className="customizer-label">Add to Cart Button Text</label>
                <input
                  type="text"
                  value={data.product_hero.cta_text}
                  onChange={(e) => updateHero({ cta_text: e.target.value })}
                  className="customizer-input"
                />
              </div>
            </div>
          )}
        </div>

        {/* 3. Benefits Section */}
        <div className="border border-stone-150 rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveSection(activeSection === "benefits" ? "" : "benefits")}
            className="w-full flex justify-between items-center p-3.5 bg-stone-50/50 hover:bg-stone-50 text-left font-display font-semibold text-xs text-stone-700 focus:outline-none cursor-pointer"
          >
            <span>🌱 Benefits Timeline</span>
            <span className="text-2xs text-stone-400">Section 2</span>
          </button>
          {activeSection === "benefits" && (
            <div className="p-4 border-t border-stone-100 space-y-3.5 bg-white">
              <div>
                <label className="customizer-label">Section Heading</label>
                <input
                  type="text"
                  value={data.benefits.heading}
                  onChange={(e) => updateBenefits({ heading: e.target.value })}
                  className="customizer-input"
                />
              </div>
              <div>
                <label className="customizer-label">Section Subheading</label>
                <textarea
                  value={data.benefits.description}
                  onChange={(e) => updateBenefits({ description: e.target.value })}
                  className="customizer-input h-16"
                />
              </div>
              <div>
                <label className="customizer-label">Lifestyle Image URL</label>
                <input
                  type="text"
                  value={data.benefits.left_image}
                  onChange={(e) => updateBenefits({ left_image: e.target.value })}
                  className="customizer-input text-xs"
                />
              </div>

              {/* Weeks Edit */}
              <div className="space-y-2 border-t border-stone-100 pt-3">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Timeline Blocks</span>
                {data.benefits.weeks.map((week, idx) => (
                  <div key={week.id} className="p-3 bg-stone-50 rounded-lg border border-stone-150 space-y-2">
                    <span className="text-[10px] font-bold text-amber-600 uppercase">{week.label}</span>
                    <input
                      type="text"
                      value={week.title}
                      onChange={(e) => {
                        const newWeeks = [...data.benefits.weeks];
                        newWeeks[idx].title = e.target.value;
                        updateBenefits({ weeks: newWeeks });
                      }}
                      className="customizer-input text-xs"
                      placeholder="Title"
                    />
                    <textarea
                      value={week.description}
                      onChange={(e) => {
                        const newWeeks = [...data.benefits.weeks];
                        newWeeks[idx].description = e.target.value;
                        updateBenefits({ weeks: newWeeks });
                      }}
                      className="customizer-input text-xs h-12"
                      placeholder="Description"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Customer Reviews */}
        <div className="border border-stone-150 rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveSection(activeSection === "reviews" ? "" : "reviews")}
            className="w-full flex justify-between items-center p-3.5 bg-stone-50/50 hover:bg-stone-50 text-left font-display font-semibold text-xs text-stone-700 focus:outline-none cursor-pointer"
          >
            <span>💬 Customer Reviews</span>
            <span className="text-2xs text-stone-400">Section 3</span>
          </button>
          {activeSection === "reviews" && (
            <div className="p-4 border-t border-stone-100 space-y-3.5 bg-white">
              <div>
                <label className="customizer-label">Section Heading</label>
                <input
                  type="text"
                  value={data.reviews.heading}
                  onChange={(e) => updateReviews({ heading: e.target.value })}
                  className="customizer-input"
                />
              </div>
              <div>
                <label className="customizer-label">Section Subheading</label>
                <input
                  type="text"
                  value={data.reviews.subheading}
                  onChange={(e) => updateReviews({ subheading: e.target.value })}
                  className="customizer-input"
                />
              </div>

              {/* Individual reviews */}
              <div className="space-y-3 border-t border-stone-100 pt-3">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Review Blocks</span>
                {data.reviews.reviews.map((rev, idx) => (
                  <div key={rev.id} className="p-3 bg-stone-50 rounded-lg border border-stone-150 space-y-2">
                    <div className="flex justify-between items-center">
                      <input
                        type="text"
                        value={rev.name}
                        onChange={(e) => {
                          const newRevs = [...data.reviews.reviews];
                          newRevs[idx].name = e.target.value;
                          updateReviews({ reviews: newRevs });
                        }}
                        className="customizer-input text-xs font-semibold w-2/3"
                        placeholder="Customer Name"
                      />
                      <span className="text-2xs font-bold text-amber-500">⭐ {rev.rating} / 5</span>
                    </div>
                    <textarea
                      value={rev.text}
                      onChange={(e) => {
                        const newRevs = [...data.reviews.reviews];
                        newRevs[idx].text = e.target.value;
                        updateReviews({ reviews: newRevs });
                      }}
                      className="customizer-input text-xs h-16"
                      placeholder="Review Comment"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 5. Dimensions + Features */}
        <div className="border border-stone-150 rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveSection(activeSection === "dimensions" ? "" : "dimensions")}
            className="w-full flex justify-between items-center p-3.5 bg-stone-50/50 hover:bg-stone-50 text-left font-display font-semibold text-xs text-stone-700 focus:outline-none cursor-pointer"
          >
            <span>📏 Specs & Dimensions</span>
            <span className="text-2xs text-stone-400">Section 4</span>
          </button>
          {activeSection === "dimensions" && (
            <div className="p-4 border-t border-stone-100 space-y-3.5 bg-white">
              <div>
                <label className="customizer-label">Specification Image</label>
                <input
                  type="text"
                  value={data.dimensions_features.image}
                  onChange={(e) => updateDimensions({ image: e.target.value })}
                  className="customizer-input text-xs"
                />
              </div>
              <div>
                <label className="customizer-label">Headline Title</label>
                <input
                  type="text"
                  value={data.dimensions_features.title}
                  onChange={(e) => updateDimensions({ title: e.target.value })}
                  className="customizer-input"
                />
              </div>
              <div>
                <label className="customizer-label">Subtitle Description</label>
                <input
                  type="text"
                  value={data.dimensions_features.subtitle}
                  onChange={(e) => updateDimensions({ subtitle: e.target.value })}
                  className="customizer-input"
                />
              </div>
            </div>
          )}
        </div>

        {/* 6. Problem / Solution Section */}
        <div className="border border-stone-150 rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveSection(activeSection === "problemsolution" ? "" : "problemsolution")}
            className="w-full flex justify-between items-center p-3.5 bg-stone-50/50 hover:bg-stone-50 text-left font-display font-semibold text-xs text-stone-700 focus:outline-none cursor-pointer"
          >
            <span>⚠️ Problem vs. Solution</span>
            <span className="text-2xs text-stone-400">Section 5</span>
          </button>
          {activeSection === "problemsolution" && (
            <div className="p-4 border-t border-stone-100 space-y-3.5 bg-white">
              <div>
                <label className="customizer-label">Main Heading</label>
                <input
                  type="text"
                  value={data.problem_solution.heading}
                  onChange={(e) => updateProblemSolution({ heading: e.target.value })}
                  className="customizer-input"
                />
              </div>
              <div>
                <label className="customizer-label">Subheading</label>
                <textarea
                  value={data.problem_solution.subheading}
                  onChange={(e) => updateProblemSolution({ subheading: e.target.value })}
                  className="customizer-input h-16"
                />
              </div>

              {/* Quick stats percentages edit */}
              <div className="space-y-2 border-t border-stone-100 pt-3">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Satisfaction Stats</span>
                {data.problem_solution.stats.map((st, idx) => (
                  <div key={st.id} className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={st.percentage}
                      onChange={(e) => {
                        const newStats = [...data.problem_solution.stats];
                        newStats[idx].percentage = e.target.value;
                        updateProblemSolution({ stats: newStats });
                      }}
                      className="customizer-input w-16 text-center text-xs font-bold"
                      placeholder="98%"
                    />
                    <input
                      type="text"
                      value={st.text}
                      onChange={(e) => {
                        const newStats = [...data.problem_solution.stats];
                        newStats[idx].text = e.target.value;
                        updateProblemSolution({ stats: newStats });
                      }}
                      className="customizer-input text-xs"
                      placeholder="Stat text"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 7. Comparison Table */}
        <div className="border border-stone-150 rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveSection(activeSection === "comparison" ? "" : "comparison")}
            className="w-full flex justify-between items-center p-3.5 bg-stone-50/50 hover:bg-stone-50 text-left font-display font-semibold text-xs text-stone-700 focus:outline-none cursor-pointer"
          >
            <span>📊 Comparison Grid</span>
            <span className="text-2xs text-stone-400">Section 9</span>
          </button>
          {activeSection === "comparison" && (
            <div className="p-4 border-t border-stone-100 space-y-3.5 bg-white">
              <div>
                <label className="customizer-label">Left Headline</label>
                <input
                  type="text"
                  value={data.comparison_table.heading}
                  onChange={(e) => updateComparison({ heading: e.target.value })}
                  className="customizer-input"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="customizer-label">Ours Tag</label>
                  <input
                    type="text"
                    value={data.comparison_table.ours_label}
                    onChange={(e) => updateComparison({ ours_label: e.target.value })}
                    className="customizer-input"
                  />
                </div>
                <div>
                  <label className="customizer-label">Others Tag</label>
                  <input
                    type="text"
                    value={data.comparison_table.others_label}
                    onChange={(e) => updateComparison({ others_label: e.target.value })}
                    className="customizer-input"
                  />
                </div>
              </div>

              {/* Rows List */}
              <div className="space-y-2 border-t border-stone-100 pt-3">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Comparison Rows</span>
                {data.comparison_table.rows.map((row, idx) => (
                  <div key={row.id} className="flex gap-2 items-center justify-between p-2 bg-stone-50 rounded-lg border border-stone-100">
                    <input
                      type="text"
                      value={row.name}
                      onChange={(e) => {
                        const newRows = [...data.comparison_table.rows];
                        newRows[idx].name = e.target.value;
                        updateComparison({ rows: newRows });
                      }}
                      className="customizer-input text-xs bg-transparent border-none py-1 w-1/2 font-semibold"
                    />
                    <div className="flex gap-3">
                      <label className="flex items-center gap-1 text-[10px] text-stone-600 font-medium select-none">
                        <input
                          type="checkbox"
                          checked={row.ours}
                          onChange={(e) => {
                            const newRows = [...data.comparison_table.rows];
                            newRows[idx].ours = e.target.checked;
                            updateComparison({ rows: newRows });
                          }}
                          className="rounded text-amber-500 w-3.5 h-3.5"
                        /> Ours
                      </label>
                      <label className="flex items-center gap-1 text-[10px] text-stone-600 font-medium select-none">
                        <input
                          type="checkbox"
                          checked={row.others}
                          onChange={(e) => {
                            const newRows = [...data.comparison_table.rows];
                            newRows[idx].others = e.target.checked;
                            updateComparison({ rows: newRows });
                          }}
                          className="rounded text-stone-400 w-3.5 h-3.5"
                        /> Others
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 8. FAQ Accordions */}
        <div className="border border-stone-150 rounded-xl overflow-hidden">
          <button
            onClick={() => setActiveSection(activeSection === "faqs" ? "" : "faqs")}
            className="w-full flex justify-between items-center p-3.5 bg-stone-50/50 hover:bg-stone-50 text-left font-display font-semibold text-xs text-stone-700 focus:outline-none cursor-pointer"
          >
            <span>❓ FAQs Accordion</span>
            <span className="text-2xs text-stone-400">Section 10</span>
          </button>
          {activeSection === "faqs" && (
            <div className="p-4 border-t border-stone-100 space-y-3.5 bg-white">
              <div>
                <label className="customizer-label">FAQ Section Title</label>
                <input
                  type="text"
                  value={data.faqs.heading}
                  onChange={(e) => updateFaqs({ heading: e.target.value })}
                  className="customizer-input"
                />
              </div>

              {/* Items */}
              <div className="space-y-3 border-t border-stone-100 pt-3">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Accordion Items</span>
                {data.faqs.items.map((item, idx) => (
                  <div key={item.id} className="p-3 bg-stone-50 rounded-lg border border-stone-150 space-y-2">
                    <input
                      type="text"
                      value={item.question}
                      onChange={(e) => {
                        const newItems = [...data.faqs.items];
                        newItems[idx].question = e.target.value;
                        updateFaqs({ items: newItems });
                      }}
                      className="customizer-input text-xs font-semibold"
                      placeholder="Question"
                    />
                    <textarea
                      value={item.answer}
                      onChange={(e) => {
                        const newItems = [...data.faqs.items];
                        newItems[idx].answer = e.target.value;
                        updateFaqs({ items: newItems });
                      }}
                      className="customizer-input text-xs h-16"
                      placeholder="Answer text..."
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Exporter Quick Button */}
      <div className="p-4 border-t border-stone-100 bg-stone-50 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
        <span className="text-2xs text-stone-500 font-medium">Click any tab on the right to download Liquid code!</span>
      </div>
    </div>
  );
}
