export interface AnnouncementBar {
  show: boolean;
  text: string;
  bg_color: string;
  text_color: string;
}

export interface ShortBullet {
  id: string;
  text: string;
}

export interface VideoThumb {
  id: string;
  image: string;
  name: string;
  video_url: string;
}

export interface ProductHero {
  title: string;
  rating: number;
  reviews_count: number;
  badge_text: string;
  short_description_bullets: ShortBullet[];
  price: string;
  compare_at_price: string;
  discount_badge_text: string;
  primary_image: string;
  secondary_images: string[];
  cta_text: string;
  video_thumbnails: VideoThumb[];
  trust_badge_text_1: string;
  trust_badge_text_2: string;
}

export interface BenefitWeek {
  id: string;
  label: string;
  title: string;
  description: string;
}

export interface BenefitsSection {
  label: string;
  heading: string;
  description: string;
  left_image: string;
  weeks: BenefitWeek[];
}

export interface CustomerReviewItem {
  id: string;
  name: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface CustomerReviews {
  heading: string;
  subheading: string;
  rating_count_label: string;
  reviews: CustomerReviewItem[];
}

export interface DimensionBullet {
  id: string;
  title: string;
  text: string;
}

export interface DimensionsFeatures {
  image: string;
  title: string;
  subtitle: string;
  bullets: DimensionBullet[];
  cta_text: string;
}

export interface StatItem {
  id: string;
  percentage: string;
  text: string;
}

export interface ProblemSolution {
  heading: string;
  subheading: string;
  problems: { id: string; text: string }[];
  solutions: { id: string; text: string }[];
  stats: StatItem[];
  footnote: string;
}

export interface FeatureGridItem {
  id: string;
  image: string;
  title: string;
  description: string;
}

export interface FeaturesGrid {
  heading: string;
  subheading: string;
  features: FeatureGridItem[];
}

export interface StepItem {
  id: string;
  image: string;
  title: string;
  description: string;
}

export interface HowItWorks {
  heading: string;
  subheading: string;
  steps: StepItem[];
}

export interface LogosSection {
  heading: string;
  logos: string[];
}

export interface ComparisonRow {
  id: string;
  name: string;
  ours: boolean;
  others: boolean;
}

export interface ComparisonTable {
  heading: string;
  subheading: string;
  ours_label: string;
  others_label: string;
  rows: ComparisonRow[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQSection {
  heading: string;
  items: FAQItem[];
}

export interface GuaranteeSection {
  heading: string;
  description: string;
  cta_text: string;
  faces: string[];
}

export interface RecommendedProductItem {
  id: string;
  title: string;
  image: string;
  price: string;
  compare_at_price: string;
  rating: number;
  discount: string;
}

export interface RecommendedProducts {
  heading: string;
  products: RecommendedProductItem[];
}

export interface LandingPageData {
  announcement_bar: AnnouncementBar;
  product_hero: ProductHero;
  benefits: BenefitsSection;
  reviews: CustomerReviews;
  dimensions_features: DimensionsFeatures;
  problem_solution: ProblemSolution;
  features_grid: FeaturesGrid;
  how_it_works: HowItWorks;
  logos: LogosSection;
  comparison_table: ComparisonTable;
  faqs: FAQSection;
  guarantee: GuaranteeSection;
  recommended_products: RecommendedProducts;
}
