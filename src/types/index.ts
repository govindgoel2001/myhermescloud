export interface TestimonialCard {
  name: string;
  handle: string;
  platform: 'twitter' | 'reddit';
  avatar: string;
  text: string;
  upvotes?: number;
  comments?: number;
  retweets?: number;
  likes?: number;
  bookmarks?: number;
}

export interface FeatureCard {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
}

export interface CapabilityCard {
  icon: string; // image path to SVG icon
  title: string;
  description: string;
}

export interface SkillCard {
  iconSrc: string;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  number: number;
  title: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PlatformDownload {
  name: string;
  icon: string;
  status: 'live' | 'coming-soon';
  href?: string;
}
