export type PlatformKind =
  | "app-store"
  | "google-play"
  | "website"
  | "developer";

export interface PlatformLink {
  label: string;
  url: string;
  kind: PlatformKind;
  primary?: boolean;
}

export interface Feature {
  title: string;
  body: string;
}

export interface UseCase {
  title: string;
  body: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ComparisonRow {
  /** The alternative people reach for, e.g. "Taking multiple screenshots" */
  alternative: string;
  /** What makes the alternative painful */
  drawback: string;
  /** How this product solves it */
  advantage: string;
}

export interface ProjectTheme {
  /** Saturated accent color (hex) unique to this project */
  accent: string;
  /** Very light tint of the accent for section backgrounds (hex) */
  accentSoft: string;
  /** Dark, readable shade of the accent for text on light backgrounds (hex) */
  accentInk: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  /** Intrinsic pixel dimensions so the browser reserves layout space */
  width: number;
  height: number;
}

export interface ProjectProofPoint {
  title: string;
  body: string;
}

export interface ProjectSpotlight {
  eyebrow: string;
  heading: string;
  body: string;
  points: string[];
  media: Screenshot;
}

export interface ProjectOptions {
  heading: string;
  intro: string;
  items: {
    title: string;
    status: "available" | "upcoming";
    body: string;
    details: string[];
  }[];
  note: string;
  links: { label: string; href: string }[];
}

export interface Project {
  slug: string;
  name: string;
  /** Human-readable category with keywords, e.g. "Video reframing app for iPhone" */
  category: string;
  oneLiner: string;
  description: string;
  /** The problem this product exists to solve, stated plainly */
  problem: { heading: string; body: string };
  /** How the product solves it */
  solution: { heading: string; body: string };
  /** 3–6 concrete capabilities */
  features: Feature[];
  /** 2–4 real-world scenarios (optional) */
  useCases?: UseCase[];
  /** Honest comparison against the ways people solve this today (optional) */
  comparison?: { heading: string; rows: ComparisonRow[] };
  /** 3–6 questions people actually search for; rendered and emitted as FAQPage JSON-LD */
  faqs: Faq[];
  /** Search phrases this page should rank for */
  keywords: string[];
  seo: { title: string; description: string };
  /** schema.org applicationCategory value, e.g. "UtilitiesApplication" */
  applicationCategory: string;
  theme: ProjectTheme;
  tags: string[];
  featured?: boolean;
  /** App icon path under /public */
  hero: string;
  /** Optional editorial image used beside the primary conversion copy */
  heroMedia?: Screenshot;
  /** Short, factual reasons to choose the product */
  proofPoints?: ProjectProofPoint[];
  /** Visible funding choices; upcoming options must not become shipped features in JSON-LD. */
  options?: ProjectOptions;
  /** Show the screenshots directly below the hero instead of after the features. */
  featuredScreenshots?: boolean;
  screenshots?: Screenshot[];
  /** Optional long-form capability callout */
  spotlight?: ProjectSpotlight;
  platforms: PlatformLink[];
  resources?: { label: string; url: string }[];
  /** Related editorial slug; shown only when the article is visible. */
  newsSlug?: string;
  /** Machine-readable JSON-LD offer; price is "0" for free products */
  offer?: { price: string; description?: string };
  /** e.g. "iOS", "iOS, Android", "Web" — used in JSON-LD */
  operatingSystem?: string;
  cta: { heading: string; body: string };
}
