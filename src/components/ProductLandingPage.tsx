import React, { useState, useEffect } from "react";
import { LandingPageData } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, Check, X, ChevronDown, ChevronUp, ShoppingBag, Play, ShieldCheck, 
  Truck, ArrowRight, Shield, RefreshCw, ThumbsUp, ChevronLeft, ChevronRight, HelpCircle
} from "lucide-react";

interface ProductLandingPageProps {
  data: LandingPageData;
  isMobileView?: boolean;
}

export default function ProductLandingPage({ data, isMobileView = false }: ProductLandingPageProps) {
  const { 
    announcement_bar, product_hero, benefits, reviews, dimensions_features, 
    problem_solution, features_grid, how_it_works, logos, comparison_table, 
    faqs, guarantee, recommended_products 
  } = data;

  // State management for interactive features
  const [activeImage, setActiveImage] = useState<string>(product_hero.primary_image);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeVariant, setActiveVariant] = useState<string>("Standard Wand (Includes 2 Heads)");
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [activeReviewIdx, setActiveReviewIdx] = useState<number>(0);
  const [videoModalUrl, setVideoModalUrl] = useState<string | null>(null);
  const [cartSuccess, setCartSuccess] = useState<boolean>(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState<boolean>(false);

  // Sync active image with primary image change in customizer
  useEffect(() => {
    setActiveImage(product_hero.primary_image);
  }, [product_hero.primary_image]);

  // Monitor scroll for mobile sticky CTA
  useEffect(() => {
    const handleScroll = (e: any) => {
      const container = e.target;
      if (container && container.scrollTop > 500) {
        setIsScrolledPastHero(true);
      } else {
        setIsScrolledPastHero(false);
      }
    };

    // Find scrollable viewport (either window or mobile container)
    const view = document.getElementById("mobile-screen-view") || window;
    if (view === window) {
      window.addEventListener("scroll", handleScroll);
    } else {
      view.addEventListener("scroll", handleScroll);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (view) view.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    setCartSuccess(true);
    setTimeout(() => setCartSuccess(false), 3000);
  };

  const handleScrollToHero = () => {
    const heroSection = document.getElementById("product-hero-form");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative text-[#1F1F1F] bg-[#FFF8EC] selection:bg-yellow-200 selection:text-stone-900 leading-normal">
      
      {/* 1. Announcement Bar */}
      {announcement_bar.show && (
        <div 
          style={{ backgroundColor: "#1F1F1F", color: "#FFFFFF" }}
          className="py-2 text-center font-sans font-black tracking-widest text-[10px] md:text-[11px] uppercase flex items-center justify-center gap-2"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FFC928] animate-pulse"></span>
          {announcement_bar.text}
        </div>
      )}

      {/* 2. Header Logo Bar */}
      <header className="py-5 px-6 md:px-10 border-b border-stone-200 bg-[#FFF8EC] flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FFC928] flex items-center justify-center font-black text-stone-950 font-sans border-2 border-[#1F1F1F]">S</div>
          <span className="font-sans font-black text-xl tracking-tighter uppercase text-[#1F1F1F]">SHOWER<span className="text-stone-500">GLIDE.</span></span>
        </div>
        
        <div className="flex items-center gap-6 text-xs font-sans font-black uppercase tracking-widest text-[#1F1F1F]">
          <span className="hidden sm:inline-block text-[11px]">Free Shipping on Orders Over $35</span>
          <button 
            onClick={handleScrollToHero}
            className="bg-[#FFC928] hover:bg-yellow-400 text-[#1F1F1F] font-black px-5 py-2.5 rounded-full border-2 border-[#1F1F1F] text-[10px] uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-yellow-200/50"
          >
            Shop Now
          </button>
        </div>
      </header>

      {/* 3. Product Hero */}
      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto bg-[#FFF8EC] border-b border-stone-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Hero Left: Product Images Grid / Slider */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative rounded-[24px] border-2 border-[#1F1F1F] bg-white overflow-hidden aspect-square flex items-center justify-center shadow-lg">
              <img 
                src={activeImage} 
                alt="Main Product" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-6 left-6 bg-[#FFC928] text-stone-950 font-sans font-black text-[10px] px-3.5 py-1.5 rounded-full tracking-wider uppercase border border-[#1F1F1F] shadow-sm">
                {product_hero.discount_badge_text}
              </span>
            </div>

            {/* Thumbnails grid */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
              {product_hero.secondary_images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-[16px] overflow-hidden border-2 bg-white flex-shrink-0 transition-all cursor-pointer ${
                    activeImage === img ? "border-[#FFC928] ring-2 ring-stone-950 scale-95 shadow-md" : "border-stone-200 hover:border-[#1F1F1F]"
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>

            {/* See It in Action Videos under gallery */}
            <div className="pt-4 border-t border-stone-200/60">
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block mb-3 text-center">See it in action</span>
              <div className="flex justify-center gap-4">
                {product_hero.video_thumbnails.map((vid) => (
                  <div 
                    key={vid.id}
                    onClick={() => setVideoModalUrl(vid.video_url)}
                    className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#FFC928] cursor-pointer hover:scale-105 transition-all flex-shrink-0 group shadow-sm"
                  >
                    <img src={vid.image} alt={vid.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all">
                      <Play className="w-4 h-4 text-white fill-current" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Right: Conversion Sidebar */}
          <div id="product-hero-form" className="lg:col-span-5 space-y-6 flex flex-col justify-center">
            
            {/* Rating Stars and Count */}
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex text-[#FFC928]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-current stroke-[#1F1F1F] stroke-[1.5]" />
                  ))}
                </div>
                <span className="text-[10px] text-[#1F1F1F] font-black uppercase tracking-wider bg-[#FFC928]/15 px-3 py-1 rounded-full border border-[#FFC928]/30">
                  Rated {product_hero.rating}/5 — {product_hero.reviews_count} Reviews
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-5.5xl font-sans font-black tracking-tighter leading-[0.9] text-[#1F1F1F] uppercase">
                {product_hero.title}
              </h1>
              <div className="inline-block bg-[#FFC928] text-[#1F1F1F] text-[9px] font-black px-3.5 py-1.5 rounded-full border-2 border-[#1F1F1F] uppercase tracking-widest shadow-xs">
                ★ {product_hero.badge_text}
              </div>
            </div>

            {/* Description list */}
            <p className="text-stone-700 text-xs md:text-sm leading-relaxed font-medium">
              Keep your back comfortable and your bathroom spotless by reaching tough corners with this premium, extendable long-handle scrub brush.
            </p>

            {/* Highlighted Bullets */}
            <div className="grid grid-cols-2 gap-3 py-1.5">
              {product_hero.short_description_bullets.map((b) => (
                <div key={b.id} className="flex items-center gap-2 text-[#1F1F1F] text-2xs font-black uppercase tracking-wider">
                  <div className="w-5 h-5 rounded-full bg-[#FFC928] text-[#1F1F1F] flex items-center justify-center border border-[#1F1F1F] flex-shrink-0 shadow-xs">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>{b.text}</span>
                </div>
              ))}
            </div>

            {/* Pricing Box */}
            <div className="p-5 rounded-[24px] bg-white border-2 border-[#1F1F1F] flex items-center justify-between shadow-md">
              <div>
                <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest block mb-1">Exclusive Direct Offer</span>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-sans font-black text-[#1F1F1F]">${product_hero.price}</span>
                  <span className="text-sm text-stone-400 line-through font-bold">${product_hero.compare_at_price}</span>
                </div>
              </div>
              <span className="bg-red-500 text-white text-[9px] font-sans font-black px-3.5 py-2 rounded-full border-2 border-red-600 uppercase tracking-widest shadow-xs">
                {product_hero.discount_badge_text}
              </span>
            </div>

            {/* Variant selector */}
            <div className="space-y-2">
              <span className="text-[9px] font-black text-[#1F1F1F] uppercase tracking-widest block">Select Configuration:</span>
              <div className="grid grid-cols-1 gap-2">
                {[
                  "Standard Wand (Includes 2 Heads)",
                  "Pro Care Bundle (Includes 4 Heads + Extension Pole)"
                ].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setActiveVariant(v)}
                    className={`p-3.5 rounded-full border-2 text-left text-2xs font-black uppercase tracking-wider flex justify-between items-center transition-all cursor-pointer ${
                      activeVariant === v 
                        ? "border-[#1F1F1F] bg-[#FFC928] text-stone-950 shadow-sm" 
                        : "border-stone-200 hover:border-[#1F1F1F] bg-white text-stone-600"
                    }`}
                  >
                    <span>{v}</span>
                    <span className="font-black font-sans">{v.includes("Pro") ? "+$10.00" : "Included"}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Form Add To Cart */}
            <form onSubmit={handleAddToCart} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Quantity */}
                <div className="flex items-center border-2 border-[#1F1F1F] bg-white rounded-full overflow-hidden self-start sm:self-auto">
                  <button 
                    type="button" 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-stone-600 hover:bg-[#FFF8EC] font-black text-sm transition-all cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-black font-mono">{quantity}</span>
                  <button 
                    type="button" 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-stone-600 hover:bg-[#FFF8EC] font-black text-sm transition-all cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Big Yellow CTA */}
                <button
                  type="submit"
                  className="flex-1 bg-[#FFC928] hover:bg-yellow-400 active:scale-95 text-stone-950 font-sans font-black py-4.5 px-8 rounded-full border-2 border-[#1F1F1F] transition-all shadow-lg shadow-yellow-200/50 flex items-center justify-center gap-2.5 text-xs uppercase tracking-widest cursor-pointer"
                >
                  <ShoppingBag className="w-4.5 h-4.5" />
                  {product_hero.cta_text}
                </button>
              </div>

              {/* Cart Add Success Toast */}
              <AnimatePresence>
                {cartSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-3.5 rounded-[16px] bg-[#FFF8EC] border-2 border-emerald-500 text-stone-900 text-xs font-black uppercase tracking-wider flex items-center gap-2"
                  >
                    <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span>Added {quantity}x to Bag — redirecting...</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>

            {/* Trust assurances */}
            <div className="grid grid-cols-2 gap-3 text-[9px] text-[#1F1F1F] font-black uppercase tracking-widest border-t-2 border-[#1F1F1F]/10 pt-4">
              <span className="flex items-center gap-2"><ShieldCheck className="w-4.5 h-4.5 text-stone-900 flex-shrink-0 fill-[#FFC928]" />{product_hero.trust_badge_text_1}</span>
              <span className="flex items-center gap-2"><Truck className="w-4.5 h-4.5 text-stone-900 flex-shrink-0 fill-[#FFC928]" />{product_hero.trust_badge_text_2}</span>
            </div>

            {/* Credit Cards Badges */}
            <div className="flex flex-wrap justify-center gap-2 pt-1 opacity-90">
              {["Visa", "Mastercard", "ShopPay", "PayPal", "GooglePay", "ApplePay"].map((card) => (
                <span key={card} className="text-[9px] font-black font-sans px-3 py-1 bg-white border-2 border-[#1F1F1F] rounded-full text-[#1F1F1F] uppercase tracking-wider shadow-xs">{card}</span>
              ))}
            </div>

            {/* Tiny Customer Testimonial Widget */}
            <div className="p-5 rounded-[24px] bg-white border-2 border-[#1F1F1F] flex items-start gap-3 relative overflow-hidden shadow-xs">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80" 
                alt="Testimonial Buyer" 
                className="w-10 h-10 rounded-full object-cover border-2 border-[#1F1F1F] flex-shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-1">
                <div className="flex text-[#FFC928]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current stroke-[#1F1F1F]" />)}
                </div>
                <p className="text-2xs text-stone-700 leading-normal italic font-medium">
                  "Cleaning the shower is actually quick now. I just stand there and reach the top corners without any effort. It feels super sturdy in my hand."
                </p>
                <span className="block text-[9px] font-black text-stone-400 uppercase tracking-widest">— Jessica K. (Verified Buyer)</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Benefits Section (Cream background) */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] uppercase tracking-widest font-sans font-black bg-[#1F1F1F] text-[#FFC928] px-3 py-1 rounded-full inline-block">
              {benefits.label}
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
              {benefits.heading}
            </h2>
            <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-medium">
              {benefits.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Beautiful Gallery montage */}
            <div className="relative rounded-[24px] overflow-hidden border-2 border-[#1F1F1F] bg-white aspect-square shadow-md group">
              <img 
                src={benefits.left_image} 
                alt="Scrub brush home scenarios" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <span className="text-[9px] font-black font-sans uppercase tracking-wider bg-[#FFC928] text-stone-950 px-2.5 py-1 rounded-full mb-1.5 inline-block">Pro-Tier Design</span>
                  <h4 className="text-sm font-black uppercase tracking-wide">Perfect for tubs, tile grout, and tight corners</h4>
                </div>
              </div>
            </div>

            {/* Right: Four stacked benefit blocks */}
            <div className="space-y-4">
              {benefits.weeks.map((week, idx) => (
                <div 
                  key={week.id} 
                  className="bg-white p-5 rounded-[24px] border-2 border-stone-200 hover:border-[#1F1F1F] transition-all flex items-start gap-4 shadow-xs group"
                >
                  <span className="inline-flex w-10 h-10 rounded-full bg-[#FFF8EC] text-[#1F1F1F] text-xs font-black font-sans items-center justify-center flex-shrink-0 border-2 border-[#1F1F1F] group-hover:bg-[#FFC928] group-hover:scale-105 transition-all">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-xs font-sans font-black text-[#1F1F1F] mb-1 uppercase tracking-wider">{week.title}</h3>
                    <p className="text-[11px] text-stone-600 font-medium leading-relaxed">{week.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 4.5 6 Live Cleaning Demonstrations (Interactive Videos) */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3.5">
            <span className="text-[10px] font-black text-[#1F1F1F] uppercase tracking-widest bg-[#FFC928] px-3.5 py-1.5 rounded-full border border-[#1F1F1F] inline-block">
              Proven Results
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
              6 Live Cleaning Demonstrations
            </h2>
            <p className="text-stone-600 text-xs md:text-sm font-medium">
              Watch the ShowerGlide effortlessly tackle real bathroom grime, high walls, tight crevices, and tough marble grout in real time.
            </p>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                id: "v-demo-1",
                title: "Deep Grout & Floor Squeegee",
                titleAr: "تنظيف الفواصل وممسحة الأرضيات العميقة",
                description: "Watch the 180° rotatable dual-edge brush head scrub deep into marble tile grout and squeegee away dirty foam in a single swipe.",
                descriptionAr: "شاهد رأس الفرشاة المزدوجة القابلة للدوران بـ 180 درجة وهو ينظف بعمق فواصل الرخام ويمسح الرغوة المتسخة في تمريرة واحدة.",
                videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c02c6d7d6f5df23bc118cf9e658e38d4&profile_id=139&oauth2_token_id=57447761",
                badge: "Marble & Grout",
                time: "0:13"
              },
              {
                id: "v-demo-2",
                title: "Pain-Free High-Reach Wall Scrubbing",
                titleAr: "تنظيف الجدران العالية بدون ألم",
                description: "Clean all the way to the top of the shower walls or around the tub edge with pink suds without bending, kneeling, or hurting your back.",
                descriptionAr: "نظف جدران الدش العالية وحواف الحوض بالرغوة الوردية دون الحاجة إلى الانحناء أو الركوع أو إيذاء ظهرك.",
                videoUrl: "https://player.vimeo.com/external/435674703.sd.mp4?s=51df19363591460aa97cdbdf29737e408ec2102a&profile_id=165&oauth2_token_id=57447761",
                badge: "High Reach",
                time: "0:13"
              },
              {
                id: "v-demo-3",
                title: "Corner & Grout Detailing",
                titleAr: "تنظيف الزوايا والتفاصيل الضيقة",
                description: "Clean narrow grout lines, tight wall corners, window frames, and glass doors using dense, high-tensile nylon bristles that never scratch.",
                descriptionAr: "فرشاة مخصصة لتنظيف خطوط الجبس الضيقة، زوايا الجدران، إطارات النوافذ والأبواب الزجاجية بفضل شعيرات النايلون الكثيفة.",
                videoUrl: "https://player.vimeo.com/external/517602331.sd.mp4?s=9cbcdcf092df44ebbf343bc723927d7ecfef0bf0&profile_id=165&oauth2_token_id=57447761",
                badge: "Tight Corners",
                time: "0:37"
              },
              {
                id: "v-demo-4",
                title: "30-Minute Speedy Tub & Wall Prep",
                titleAr: "تنظيف سريع للحوض والجدران بـ 30 دقيقة",
                description: "Power through your entire bathtub and tile walls in half the time. The 3-stage telescoping design makes it incredibly convenient.",
                descriptionAr: "أنجز تنظيف حوض الاستحمام بالكامل وجدران السيراميك بنصف الوقت والجهد، بفضل التصميم المتداخل ثلاثي المراحل.",
                videoUrl: "https://player.vimeo.com/external/517602334.sd.mp4?s=a52994f3a479ea2359f1c7d8dc73c73335555e71&profile_id=165&oauth2_token_id=57447761",
                badge: "Tub Clean",
                time: "0:38"
              },
              {
                id: "v-demo-5",
                title: "Tough Marble Grease & Stain Removals",
                titleAr: "إزالة البقع الصعبة والدهون من الرخام",
                description: "Watch how easily stains and stubborn grease lift off premium marble and tile floors with the angled bristles and direct force distribution.",
                descriptionAr: "شاهد سهولة إزالة أصعب البقع والدهون المتراكمة من أرضيات الرخام والسيراميك مع شعيرات الفرشاة القوية وتوزيع الضغط المثالي.",
                videoUrl: "https://player.vimeo.com/external/371433853.sd.mp4?s=d00971b3e5ea7a4073d749ccb0daeeff918731ad&profile_id=139&oauth2_token_id=57447761",
                badge: "Stain Buster",
                time: "0:46"
              },
              {
                id: "v-demo-6",
                title: "360° Pivoting Tub & Under-Vanity Sweep",
                titleAr: "رأس دوار 360 درجة للحوض وتحت المغاسل",
                description: "Ditch the hunch! Scrub deep under vanities and the curvature of the tub using blue suds. Showcases the 360-degree lockable swivel neck.",
                descriptionAr: "وداعاً للانحناء المجهد! نظف تحت المغاسل وخلف التواليت وحواف الحوض المنحنية مع ميزة الرأس الدوار بزاوية 360 درجة.",
                videoUrl: "https://player.vimeo.com/external/403842182.sd.mp4?s=52ee6c2d1b0d268a735c05c6d3dfd7dc9237c76a&profile_id=165&oauth2_token_id=57447761",
                badge: "360° Swivel",
                time: "0:29"
              }
            ].map((demo) => (
              <div 
                key={demo.id}
                className="bg-white rounded-[24px] border-2 border-[#1F1F1F] shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all duration-300"
              >
                {/* Video Playback Box */}
                <div className="aspect-video bg-black relative border-b-2 border-[#1F1F1F] overflow-hidden">
                  <video 
                    src={demo.videoUrl} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay Badges */}
                  <span className="absolute top-3 left-3 bg-[#1F1F1F] text-white text-[9px] font-sans font-black px-2.5 py-1 rounded-full border border-stone-700">
                    {demo.badge}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-black/75 text-white text-[9px] font-mono px-2 py-0.5 rounded">
                    {demo.time}
                  </span>

                  {/* Play Overlay Button */}
                  <button 
                    onClick={() => setVideoModalUrl(demo.videoUrl)}
                    className="absolute inset-0 bg-black/20 hover:bg-black/40 flex items-center justify-center transition-all duration-300 group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#FFC928] text-[#1F1F1F] border-2 border-[#1F1F1F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </button>
                </div>

                {/* Info Text Box (bilingual) */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    {/* English Details */}
                    <div className="space-y-1">
                      <h3 className="text-xs font-sans font-black text-[#1F1F1F] uppercase tracking-wide">
                        {demo.title}
                      </h3>
                      <p className="text-[10px] text-stone-500 font-medium leading-relaxed">
                        {demo.description}
                      </p>
                    </div>

                    {/* Arabic Details (Right-to-Left) */}
                    <div className="space-y-1 text-right border-t border-stone-100 pt-2.5" dir="rtl">
                      <h3 className="text-xs font-sans font-black text-[#1F1F1F] tracking-wide">
                        {demo.titleAr}
                      </h3>
                      <p className="text-[10px] text-stone-600 font-medium leading-relaxed">
                        {demo.descriptionAr}
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={() => setVideoModalUrl(demo.videoUrl)}
                    className="w-full bg-[#FFF8EC] hover:bg-[#FFC928] text-[#1F1F1F] border-2 border-stone-200 hover:border-[#1F1F1F] text-[9px] font-black py-2.5 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-widest"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Watch Full Demo</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Customer Reviews (Responsive cards) */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3.5">
            <div className="flex justify-center text-[#FFC928]">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current stroke-[#1F1F1F] stroke-[1.5]" />)}
            </div>
            <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
              {reviews.heading}
            </h2>
            <p className="text-stone-500 text-[10px] font-sans font-black tracking-widest uppercase bg-[#1F1F1F]/10 px-3 py-1 rounded-full inline-block">
              {reviews.subheading}
            </p>
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.reviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-white p-6 rounded-[24px] border-2 border-stone-200 shadow-xs hover:border-[#1F1F1F] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex text-[#FFC928]">
                    {[...Array(rev.rating)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current stroke-[#1F1F1F] stroke-[1.5]" />)}
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed font-medium italic">
                    "{rev.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-stone-150 mt-6">
                  <img src={rev.avatar} alt={rev.name} className="w-9 h-9 rounded-full object-cover border-2 border-[#1F1F1F]" referrerPolicy="no-referrer" />
                  <div>
                    <span className="text-xs font-black text-stone-900 uppercase tracking-wide block">{rev.name}</span>
                    <span className="text-[9px] text-emerald-600 font-black uppercase tracking-wider flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" /> Verified Buyer
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Product Dimensions + Features */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Dimensions Spec representation */}
            <div className="rounded-[24px] overflow-hidden border-2 border-[#1F1F1F] bg-white aspect-[3/4] flex items-center justify-center shadow-md">
              <img 
                src={dimensions_features.image} 
                alt="Scrub Brush Specifications Dimensions" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Features Column */}
            <div className="space-y-8">
              <div className="space-y-2.5">
                <span className="text-[10px] font-black text-[#1F1F1F] uppercase tracking-widest bg-[#FFC928] px-3 py-1 rounded-full border border-[#1F1F1F] inline-block">Specifications Details</span>
                <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
                  {dimensions_features.title}
                </h2>
                <p className="text-stone-500 text-xs md:text-sm font-medium">
                  {dimensions_features.subtitle}
                </p>
              </div>

              {/* Specs Bullet items */}
              <div className="space-y-5">
                {dimensions_features.bullets.map((bullet) => (
                  <div key={bullet.id} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-[#FFF8EC] text-[#1F1F1F] flex items-center justify-center border-2 border-[#1F1F1F] flex-shrink-0 group-hover:bg-[#FFC928] transition-all">
                      <Star className="w-4.5 h-4.5 fill-current text-[#1F1F1F] stroke-[#1F1F1F]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-sans font-black text-[#1F1F1F] uppercase tracking-wider mb-1">{bullet.title}</h4>
                      <p className="text-[11px] text-stone-600 font-medium leading-relaxed">{bullet.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA button */}
              <button 
                onClick={handleScrollToHero}
                className="w-full sm:w-auto bg-[#FFC928] hover:bg-yellow-400 text-stone-950 font-sans font-black py-4.5 px-8 rounded-full border-2 border-[#1F1F1F] transition-all shadow-lg shadow-yellow-200/50 text-2xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{dimensions_features.cta_text}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Problem vs. Solution (Dark background) */}
      <section className="py-16 px-6 md:px-10 bg-[#1F1F1F] text-white border-b border-stone-950">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-black text-[#FFC928] uppercase tracking-widest bg-stone-800 px-3.5 py-1.5 rounded-full border border-stone-700 inline-block">Before vs After</span>
            <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tighter uppercase leading-none text-white">
              {problem_solution.heading}
            </h2>
            <p className="text-stone-400 mt-3 text-xs md:text-sm leading-relaxed max-w-2xl mx-auto font-medium">
              {problem_solution.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left comparison list (col-span-8) */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Problem list Card */}
              <div className="bg-[#1F1F1F] border-2 border-red-500/30 rounded-[24px] p-6 space-y-4 shadow-lg">
                <span className="text-[10px] font-black text-red-500 uppercase tracking-widest block border-b border-stone-850 pb-2">The Old Way</span>
                <div className="space-y-3.5">
                  {problem_solution.problems.map((prob) => (
                    <div key={prob.id} className="flex items-start gap-3 text-xs text-stone-300 font-medium">
                      <div className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/35 text-red-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <X className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{prob.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Solution list Card */}
              <div className="bg-[#1F1F1F] border-2 border-[#FFC928]/40 rounded-[24px] p-6 space-y-4 shadow-lg">
                <span className="text-[10px] font-black text-[#FFC928] uppercase tracking-widest block border-b border-stone-850 pb-2">The Pristine Way</span>
                <div className="space-y-3.5">
                  {problem_solution.solutions.map((sol) => (
                    <div key={sol.id} className="flex items-start gap-3 text-xs text-stone-200 font-bold">
                      <div className="w-5 h-5 rounded-full bg-[#FFC928]/20 border-2 border-[#FFC928] text-[#FFC928] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{sol.text}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right satisfaction metrics (col-span-4) */}
            <div className="lg:col-span-4 space-y-6">
              <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-1">Customer Outcomes</span>
              <div className="grid grid-cols-1 gap-4">
                {problem_solution.stats.map((st) => (
                  <div key={st.id} className="flex items-center gap-4 bg-stone-900 p-4 rounded-[20px] border-2 border-stone-800">
                    <div className="w-14 h-14 rounded-full border-4 border-[#FFC928] flex items-center justify-center text-sm font-sans font-black text-[#FFC928] flex-shrink-0 shadow-sm bg-[#1F1F1F]">
                      {st.percentage}
                    </div>
                    <p className="text-[11px] text-stone-300 leading-snug font-bold uppercase tracking-wider">{st.text}</p>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-stone-500 italic mt-2">
                {problem_solution.footnote}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Features Grid Section */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-black text-[#1F1F1F] uppercase tracking-widest bg-[#FFC928] px-3.5 py-1.5 rounded-full border border-[#1F1F1F] inline-block">Designed For Comfort</span>
            <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
              {features_grid.heading}
            </h2>
            <p className="text-stone-600 text-xs md:text-sm font-medium">
              {features_grid.subheading}
            </p>
          </div>

          {/* Grid columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features_grid.features.map((fg) => (
              <div key={fg.id} className="text-center space-y-4 group bg-white p-5 rounded-[24px] border-2 border-stone-200 hover:border-[#1F1F1F] transition-all shadow-xs">
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-[#1F1F1F] mx-auto bg-stone-50 shadow-md relative">
                  <img src={fg.image} alt={fg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xs font-sans font-black text-[#1F1F1F] uppercase tracking-wider">{fg.title}</h3>
                  <p className="text-[11px] text-stone-500 leading-relaxed font-medium max-w-xs mx-auto">{fg.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. How It Works (Step 1, 2, 3) */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-black text-[#1F1F1F] uppercase tracking-widest bg-[#FFC928] px-3.5 py-1.5 rounded-full border border-[#1F1F1F] inline-block">The 3-Step Routine</span>
            <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
              {how_it_works.heading}
            </h2>
            <p className="text-stone-600 text-xs md:text-sm font-medium">
              {how_it_works.subheading}
            </p>
          </div>

          {/* Three columns cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {how_it_works.steps.map((step, idx) => (
              <div 
                key={step.id} 
                className="bg-white rounded-[24px] border-2 border-stone-200 hover:border-[#1F1F1F] shadow-sm overflow-hidden transition-all text-center flex flex-col group"
              >
                <div className="aspect-[4/3] bg-stone-50 overflow-hidden relative border-b-2 border-[#1F1F1F]">
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <span className="absolute top-4 left-4 bg-[#FFC928] text-stone-950 font-sans font-black w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#1F1F1F] text-xs shadow-md">
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1 flex flex-col justify-center">
                  <h3 className="text-xs font-sans font-black text-[#1F1F1F] uppercase tracking-wider">{step.title}</h3>
                  <p className="text-[11px] text-stone-500 font-medium leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. Logos Section (As Seen On) */}
      <section className="py-12 px-6 md:px-10 bg-[#1F1F1F] text-white/55 border-b border-stone-950">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <span className="text-[10px] font-black uppercase tracking-widest text-stone-500 block">Featured In & Recognized By</span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {logos.logos.map((logo, idx) => (
              <span 
                key={idx} 
                className="font-sans font-black text-sm md:text-md uppercase tracking-widest text-stone-400 hover:text-white transition-colors select-none"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Comparison Table (Cream background) */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Info Column (col-span-5) */}
            <div className="lg:col-span-5 space-y-4 max-w-lg">
              <span className="text-[10px] font-black text-[#1F1F1F] uppercase tracking-widest bg-[#FFC928] px-3 py-1 rounded-full border border-[#1F1F1F] inline-block">Side-by-side comparison</span>
              <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
                The <span className="underline decoration-[#FFC928] decoration-4">smarter</span> way to clean
              </h2>
              <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-medium">
                {comparison_table.subheading}
              </p>
              <button 
                onClick={handleScrollToHero}
                className="bg-[#FFC928] hover:bg-yellow-400 text-stone-950 font-sans font-black px-6 py-3.5 rounded-full border-2 border-[#1F1F1F] text-2xs uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-yellow-200/50"
              >
                Upgrade Your Routine
              </button>
            </div>

            {/* Right Comparison Table Card (col-span-7) */}
            <div className="lg:col-span-7 bg-white rounded-[24px] border-2 border-[#1F1F1F] overflow-hidden shadow-md">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1F1F1F] text-[10px] font-black text-stone-400 uppercase tracking-widest border-b-2 border-[#1F1F1F]">
                    <th className="p-4 text-stone-300">Key Criteria</th>
                    <th className="p-4 text-center bg-[#FFC928] text-[#1F1F1F] font-black font-sans border-x border-[#1F1F1F]">
                      {comparison_table.ours_label}
                    </th>
                    <th className="p-4 text-center text-stone-300">{comparison_table.others_label}</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[#1F1F1F]/10 text-[11px] font-bold">
                  {comparison_table.rows.map((row) => (
                    <tr key={row.id} className="hover:bg-[#FFF8EC]/30 transition-colors">
                      <td className="p-4 font-black text-[#1F1F1F] uppercase tracking-wide">{row.name}</td>
                      <td className="p-4 text-center bg-[#FFC928]/10 border-x-2 border-[#1F1F1F]/15 font-black">
                        {row.ours ? (
                          <div className="inline-flex w-6 h-6 rounded-full bg-[#FFC928] text-stone-950 items-center justify-center text-xs font-black border-2 border-[#1F1F1F] shadow-sm">
                            ✓
                          </div>
                        ) : (
                          <div className="inline-flex w-6 h-6 rounded-full bg-red-100 text-red-800 items-center justify-center text-xs font-black border border-red-300">
                            ✕
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {row.others ? (
                          <div className="inline-flex w-6 h-6 rounded-full bg-[#1F1F1F] text-white items-center justify-center text-xs font-black">
                            ✓
                          </div>
                        ) : (
                          <div className="inline-flex w-6 h-6 rounded-full bg-red-100 text-red-800 items-center justify-center text-xs font-black border border-red-300">
                            ✕
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>

      {/* 12. FAQ Accordion section */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-3xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <span className="text-[10px] font-black text-[#1F1F1F] uppercase tracking-widest bg-[#FFC928] px-3.5 py-1.5 rounded-full border border-[#1F1F1F] inline-block">Have Questions?</span>
            <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
              {faqs.heading}
            </h2>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.items.map((item) => {
              const isExpanded = activeFaq === item.id;
              return (
                <div 
                  key={item.id} 
                  className="bg-white border-2 border-[#1F1F1F] rounded-[24px] overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(isExpanded ? null : item.id)}
                    className="w-full flex justify-between items-center p-5 text-left font-sans font-black text-xs md:text-sm text-[#1F1F1F] uppercase tracking-wide hover:bg-[#FFF8EC]/50 transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span className="ml-4 flex-shrink-0 text-stone-900 bg-[#FFC928] w-6 h-6 rounded-full flex items-center justify-center border border-[#1F1F1F]">
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 text-xs text-stone-700 leading-relaxed border-t-2 border-[#1F1F1F]/10 font-medium">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 13. Guarantee Section */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200 relative overflow-hidden">
        
        {/* Absolute Decorative customer faces in corner layout */}
        <div className="hidden lg:block absolute left-10 top-1/2 transform -translate-y-1/2 w-48 space-y-4">
          <img src={guarantee.faces[0]} alt="Buyer face 1" className="w-16 h-16 rounded-full object-cover border-2 border-[#1F1F1F] shadow-md mx-auto" />
          <img src={guarantee.faces[1]} alt="Buyer face 2" className="w-20 h-20 rounded-full object-cover border-2 border-[#1F1F1F] shadow-md ml-auto" />
        </div>
        <div className="hidden lg:block absolute right-10 top-1/2 transform -translate-y-1/2 w-48 space-y-4">
          <img src={guarantee.faces[2]} alt="Buyer face 3" className="w-20 h-20 rounded-full object-cover border-2 border-[#1F1F1F] shadow-md" />
          <img src={guarantee.faces[3]} alt="Buyer face 4" className="w-16 h-16 rounded-full object-cover border-2 border-[#1F1F1F] shadow-md mx-auto" />
        </div>

        <div className="max-w-xl mx-auto text-center bg-white p-8 md:p-12 rounded-[24px] border-2 border-[#1F1F1F] shadow-md relative z-10 space-y-6">
          <div className="w-14 h-14 rounded-full bg-[#FFC928] text-[#1F1F1F] border-2 border-[#1F1F1F] flex items-center justify-center mx-auto shadow-sm">
            <Shield className="w-7 h-7" />
          </div>
          
          <div className="space-y-2.5">
            <h2 className="text-3xl md:text-4xl font-sans font-black text-[#1F1F1F] uppercase tracking-tighter">
              Risk-Free Guarantee
            </h2>
            <p className="text-stone-600 text-xs md:text-sm font-medium leading-relaxed">
              {guarantee.description}
            </p>
          </div>

          <button 
            onClick={handleScrollToHero}
            className="w-full bg-[#FFC928] hover:bg-yellow-400 text-stone-950 font-sans font-black py-4.5 px-8 rounded-full border-2 border-[#1F1F1F] transition-all shadow-lg shadow-yellow-200/50 text-2xs uppercase tracking-widest cursor-pointer"
          >
            {guarantee.cta_text}
          </button>
        </div>
      </section>

      {/* 14. Recommended Products */}
      <section className="py-16 px-6 md:px-10 bg-[#FFF8EC] border-b border-stone-200">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-black text-[#1F1F1F] uppercase tracking-widest bg-[#FFC928] px-3.5 py-1.5 rounded-full border border-[#1F1F1F] inline-block">Frequently Bought Together</span>
            <h2 className="text-3xl md:text-5xl font-sans font-black text-[#1F1F1F] tracking-tighter uppercase leading-none">
              {recommended_products.heading}
            </h2>
          </div>

          {/* Product Cards Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {recommended_products.products.map((item) => (
              <div 
                key={item.id} 
                className="bg-white border-2 border-stone-200 rounded-[24px] overflow-hidden shadow-xs hover:shadow-md hover:border-[#1F1F1F] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-square bg-stone-50 overflow-hidden relative border-b-2 border-[#1F1F1F] flex items-center justify-center">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-[8px] font-sans font-black px-2.5 py-1 rounded-full border border-red-600">
                      {item.discount}
                    </span>
                  </div>
                  
                  <div className="p-4 space-y-1.5">
                    {/* Stars */}
                    <div className="flex text-[#FFC928]">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current stroke-[#1F1F1F] stroke-[1]" />)}
                    </div>
                    <h3 className="text-xs font-sans font-black text-[#1F1F1F] leading-snug line-clamp-1 uppercase tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="p-4 pt-0 space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-sans font-black text-stone-950">${item.price}</span>
                    <span className="text-[10px] text-stone-400 line-through font-bold">${item.compare_at_price}</span>
                  </div>

                  <button 
                    onClick={() => {
                      setCartSuccess(true);
                      setTimeout(() => setCartSuccess(false), 3000);
                    }}
                    className="w-full bg-white border-2 border-stone-200 hover:border-[#1F1F1F] hover:bg-[#FFC928] text-[#1F1F1F] text-[9px] font-black py-2.5 px-3 rounded-full transition-all flex items-center justify-center gap-1 cursor-pointer uppercase tracking-widest"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 15. Premium Footer */}
      <footer className="bg-[#1F1F1F] text-stone-400 text-xs py-12 px-6 md:px-10 border-t border-stone-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b-2 border-stone-850">
          
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 text-white">
              <div className="w-8 h-8 rounded-lg bg-[#FFC928] flex items-center justify-center font-black text-stone-950 font-sans border border-[#1F1F1F]">S</div>
              <span className="font-sans font-black text-sm tracking-tighter uppercase">SHOWER<span className="text-[#FFC928]">GLIDE</span></span>
            </div>
            <p className="text-stone-500 text-[11px] leading-relaxed font-medium">
              Redefining bathroom cleaning routines worldwide with simple materials and back-saving telescoping designs.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Quick Links</h4>
            <div className="flex flex-col gap-1.5 text-[11px] font-bold uppercase tracking-wider">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Shipping Info</a>
              <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Secure Shopping</h4>
            <p className="text-stone-500 text-[11px] leading-relaxed font-medium">
              Your payments are securely processed using standard 256-bit encryption. Safe & fast checkout.
            </p>
          </div>

        </div>
        <p className="text-center text-stone-600 text-[10px] pt-8 font-mono">
          © 2026 ShowerGlide. All Rights Reserved. Shopify Online Store 2.0 Compliant.
        </p>
      </footer>

      {/* Sticky Bottom Add To Cart on Mobile (CRO Best Practice) */}
      <AnimatePresence>
        {isMobileView && isScrolledPastHero && (
          <motion.div 
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md p-3.5 border-t-2 border-[#1F1F1F] shadow-2xl z-50 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <img src={product_hero.primary_image} alt="Brush thumbnail" className="w-10 h-10 object-cover rounded-lg border-2 border-[#1F1F1F]" referrerPolicy="no-referrer" />
              <div>
                <span className="text-[9px] text-stone-500 font-bold block leading-none uppercase tracking-wider">{product_hero.title}</span>
                <span className="text-xs font-display font-extrabold text-stone-950">${product_hero.price}</span>
              </div>
            </div>
            
            <button 
              onClick={handleScrollToHero}
              className="bg-[#FFC928] hover:bg-yellow-400 active:scale-95 text-stone-950 font-sans font-black px-6 py-2.5 rounded-full border-2 border-[#1F1F1F] text-[10px] uppercase tracking-widest transition-all shadow-md shadow-yellow-200/50 cursor-pointer flex-shrink-0"
            >
              Order Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Demonstration Lightbox Modal */}
      {videoModalUrl && (
        <div 
          onClick={() => setVideoModalUrl(null)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 cursor-pointer"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-black rounded-3xl overflow-hidden aspect-video border-2 border-[#1F1F1F] shadow-2xl cursor-default"
          >
            <button 
              onClick={() => setVideoModalUrl(null)}
              className="absolute top-4 right-4 bg-stone-900/60 hover:bg-stone-950/80 text-white p-2 rounded-full cursor-pointer transition-all border border-stone-700/50"
            >
              <X className="w-5 h-5" />
            </button>
            <video 
              src={videoModalUrl} 
              autoPlay 
              controls 
              className="w-full h-full object-cover"
            ></video>
          </div>
        </div>
      )}

    </div>
  );
}
