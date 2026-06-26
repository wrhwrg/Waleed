import { LandingPageData } from "./types";

export const defaultLandingPageData: LandingPageData = {
  announcement_bar: {
    show: true,
    text: "🔥 SPRING SALE: BUY MORE, SAVE MORE + FREE WORLDWIDE SHIPPING!",
    bg_color: "#1F1F1F",
    text_color: "#FFFFFF"
  },
  product_hero: {
    title: "ADJUSTABLE LONG HANDLE SCRUB BRUSH",
    rating: 4.9,
    reviews_count: 1185,
    badge_text: "Deep clean without the strain.",
    short_description_bullets: [
      { id: "b1", text: "Polished surfaces" },
      { id: "b2", text: "Faster scrub" },
      { id: "b3", text: "Pain-free reach" },
      { id: "b4", text: "Spotless tub" }
    ],
    price: "24.95",
    compare_at_price: "31.19",
    discount_badge_text: "SAVE 20%",
    primary_image: "/src/assets/images/main_scrub_brush_1782470433352.jpg",
    secondary_images: [
      "/src/assets/images/main_scrub_brush_1782470433352.jpg",
      "/src/assets/images/bathroom_benefits_1782470449600.jpg",
      "/src/assets/images/brush_dimensions_1782470461273.jpg",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=600&q=80"
    ],
    cta_text: "ADD TO CART",
    video_thumbnails: [
      { id: "v1", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80", name: "Sarah K.", video_url: "https://www.w3schools.com/html/mov_bbb.mp4" },
      { id: "v2", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80", name: "James L.", video_url: "https://www.w3schools.com/html/movie.mp4" },
      { id: "v3", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80", name: "David M.", video_url: "https://www.w3schools.com/html/mov_bbb.mp4" },
      { id: "v4", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80", name: "Emily R.", video_url: "https://www.w3schools.com/html/movie.mp4" }
    ],
    trust_badge_text_1: "30 Day Money Back Guarantee",
    trust_badge_text_2: "Free Shipping Included"
  },
  benefits: {
    label: "MULTI-PURPOSE SCENARIOS",
    heading: "Make Cleaning Easier Today.",
    description: "Choose a simpler routine. You will feel the comfort of a chore done well.",
    left_image: "/src/assets/images/bathroom_benefits_1782470449600.jpg",
    weeks: [
      {
        id: "w1",
        label: "Week 1",
        title: "Standing Tall Again",
        description: "Notice how you can clean the deepest corners while keeping your back completely upright and relaxed."
      },
      {
        id: "w2",
        label: "Week 2",
        title: "A New Way Home",
        description: "Moving through your chores becomes a gentle rhythm instead of a struggle against tight spaces and awkward angles."
      },
      {
        id: "w3",
        label: "Week 3",
        title: "Everything Within Reach",
        description: "Your movements feel fluid and natural as you brush away grime without needing to reach or strain yourself."
      },
      {
        id: "w4",
        label: "Week 4",
        title: "A Lighter Daily Pace",
        description: "You finish the bathroom with a sense of calm, knowing your routine no longer demands a physical toll."
      }
    ]
  },
  reviews: {
    heading: "Happy customers love their clean tubs",
    subheading: "Join our community of people enjoying easier bathroom cleanup every single day.",
    rating_count_label: "Based on 1185+ Trusted Reviews",
    reviews: [
      {
        id: "r1",
        name: "Marcus",
        rating: 5,
        text: "No more crawling on the bathroom floor for me. This handle reaches every corner perfectly. Honestly wish I found this tool sooner.",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80"
      },
      {
        id: "r2",
        name: "Elena",
        rating: 5,
        text: "It makes scrubbing the tiles feel like way less of a chore. I can finally reach the top of the shower wall without climbing on anything dangerous. Totally worth it.",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
      },
      {
        id: "r3",
        name: "David",
        rating: 5,
        text: "Cleaning used to put me in a bad mood all afternoon because of the strain. Now it is quick and simple. My bathroom stays sparkling clean and I do not have to stretch or bend at all.",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
      }
    ]
  },
  dimensions_features: {
    image: "/src/assets/images/brush_dimensions_1782470461273.jpg",
    title: "The Back Saving Tub Wand",
    subtitle: "Reach every corner without straining your back. It glides over grime with ease.",
    bullets: [
      {
        id: "df1",
        title: "Standing tall feels much better",
        text: "Standing tall feels much better than crouching. It does the hard work for you."
      },
      {
        id: "df2",
        title: "Extend the reach to hit tricky spots",
        text: "Extend the reach to hit those tricky spots. It removes soap scum effortlessly now."
      },
      {
        id: "df3",
        title: "Keep comfort close while cleaning",
        text: "Keep comfort close while cleaning the tub. It feels light in your hand."
      }
    ],
    cta_text: "GET YOURS NOW"
  },
  problem_solution: {
    heading: "DEEP CLEANING MAKES SCRUBBING EXHAUSTING",
    subheading: "Many people often dread bathroom chores because reaching every corner commonly forces an awkward stance that leaves their back feeling tired and tight afterward.",
    problems: [
      { id: "p1", text: "Bending and kneeling on hard floors hurts joints" },
      { id: "p2", text: "Reaching high corners creates shoulder stiffness" },
      { id: "p3", text: "Inhaling heavy chemical fumes close up is irritating" }
    ],
    solutions: [
      { id: "s1", text: "Scrub comfortably standing fully upright" },
      { id: "s2", text: "Steel telescoping rod easily reaches high tile walls" },
      { id: "s3", text: "Keep a healthy, safe distance from cleaning fluids" }
    ],
    stats: [
      { id: "st1", percentage: "98%", text: "The extended reach finally brought relief to chores." },
      { id: "st2", percentage: "100%", text: "Upright scrubbing created a sense of control daily." },
      { id: "st3", percentage: "98%", text: "Experienced a natural pump that lasted all evening." }
    ],
    footnote: "*Based on self reported results from 357 customers who used Adjustable Long Handle Scrub Brush consistently over a 3-month period."
  },
  features_grid: {
    heading: "BEHIND EASIER BATHROOM ROUTINES",
    subheading: "We choose simple materials for your comfort.",
    features: [
      {
        id: "fg1",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80",
        title: "Lightweight aluminum",
        description: "It keeps the handle easy to maneuver effortlessly."
      },
      {
        id: "fg2",
        image: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=400&q=80",
        title: "Firm nylon bristles",
        description: "They gently lift grime without any extra strain."
      },
      {
        id: "fg3",
        image: "https://images.unsplash.com/photo-1521791136368-1a46827d0515?auto=format&fit=crop&w=400&q=80",
        title: "Soft grip handle",
        description: "This ensures a steady hold while you reach."
      },
      {
        id: "fg4",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80",
        title: "Extendable locking frame",
        description: "It lets you scrub while standing up comfortably."
      }
    ]
  },
  how_it_works: {
    heading: "It's really simple",
    subheading: "Skip the bending and get straight to clean.",
    steps: [
      {
        id: "hw1",
        image: "https://images.unsplash.com/photo-1603796846097-bee99e4a60c9?auto=format&fit=crop&w=400&q=80",
        title: "Extend",
        description: "Find your comfortable length without straining your back."
      },
      {
        id: "hw2",
        image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=400&q=80",
        title: "Scrub",
        description: "Reach every corner of the tub with ease."
      },
      {
        id: "hw3",
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=400&q=80",
        title: "Rinse",
        description: "Watch the grime wash away effortlessly and quickly."
      }
    ]
  },
  logos: {
    heading: "As Seen On",
    logos: ["NewScientist", "Bloomberg", "COSMOPOLITAN", "Women'sHealth", "allure"]
  },
  comparison_table: {
    heading: "The smarter way to clean",
    subheading: "Stop hunching over your tub. Our design saves your back while reaching every corner with total ease.",
    ours_label: "OUR PRODUCT",
    others_label: "OTHERS",
    rows: [
      { id: "cr1", name: "Back relief", ours: true, others: false },
      { id: "cr2", name: "Extended reach", ours: true, others: false },
      { id: "cr3", name: "Adjustable comfort", ours: true, others: false },
      { id: "cr4", name: "Effortless scrubbing", ours: true, others: false },
      { id: "cr5", name: "Deep clean", ours: true, others: false },
      { id: "cr6", name: "Simple storage", ours: true, others: false }
    ]
  },
  faqs: {
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "f1",
        question: "What is this scrub brush for?",
        answer: "This scrub brush is specially designed to make cleaning tubs, showers, tiles, baseboards, floors, and hard-to-reach corners quick, easy, and painless. Its telescoping steel handle allows you to reach high walls and low corners without bending or climbing."
      },
      {
        id: "f2",
        question: "How do I use it?",
        answer: "Simply adjust the sturdy steel handle to your preferred length, lock it securely in place, apply your favorite cleaning solution to the firm nylon bristles, and scrub away. The angled brush head is optimized to hug contours and fit directly into corners."
      },
      {
        id: "f3",
        question: "How will my order ship?",
        answer: "All orders are packaged securely and shipped directly from our warehouse within 24-48 hours. You will receive a tracking link via email as soon as your parcel is dispatched."
      },
      {
        id: "f4",
        question: "Can this handle hold up to regular scrubbing?",
        answer: "Absolutely. The handle is made from lightweight but durable, reinforced aerospace-grade aluminum and high-tensile steel locks, engineered to withstand firm downwards and horizontal pressure."
      },
      {
        id: "f5",
        question: "What if I need help?",
        answer: "We support our customers 24/7. Simply reach out to our dedicated support team via the contact form on our website or email, and we'll resolve any questions within a few hours!"
      }
    ]
  },
  guarantee: {
    heading: "Risk-Free Guarantee",
    description: "We're so confident in the quality of our product that we offer a risk-free 30 day money back guarantee. If you're not completely satisfied with your purchase, simply return the item within 30 days for a full refund.",
    cta_text: "BUY IT NOW",
    faces: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80"
    ]
  },
  recommended_products: {
    heading: "Recommended Products",
    products: [
      {
        id: "rp1",
        title: "Replacement Scrub Heads (3-Pack)",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80",
        price: "14.95",
        compare_at_price: "19.95",
        rating: 4.8,
        discount: "SAVE 25%"
      },
      {
        id: "rp2",
        title: "Microfiber Polishing Cloths",
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=400&q=80",
        price: "9.95",
        compare_at_price: "14.95",
        rating: 4.9,
        discount: "SAVE 33%"
      },
      {
        id: "rp3",
        title: "Organic Bathtub Cleaning Gel",
        image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=400&q=80",
        price: "12.95",
        compare_at_price: "16.95",
        rating: 4.7,
        discount: "SAVE 23%"
      },
      {
        id: "rp4",
        title: "Corner Detailing Brush Attachment",
        image: "https://images.unsplash.com/photo-1603796846097-bee99e4a60c9?auto=format&fit=crop&w=400&q=80",
        price: "7.95",
        compare_at_price: "11.95",
        rating: 4.6,
        discount: "SAVE 33%"
      }
    ]
  }
};
