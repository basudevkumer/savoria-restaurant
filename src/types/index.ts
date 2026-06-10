// ============================================================
// CORE TYPES - Savoria Restaurant
// ============================================================

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: MenuCategory;
  rating: number;
  reviewCount: number;
  tags: string[];
  isFeatured: boolean;
  isPopular: boolean;
  isVegetarian: boolean;
  isSpicy: boolean;
  prepTime: number; // in minutes
  calories: number;
}

export type MenuCategory =
  | "starters"
  | "mains"
  | "pasta"
  | "grills"
  | "seafood"
  | "desserts"
  | "drinks"
  | "specials";

export interface CategoryInfo {
  id: MenuCategory;
  label: string;
  icon: string;
  description: string;
  count?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  review: string;
  date: string;
  dish?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export type GalleryCategory = "food" | "interior" | "events" | "team";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  badge?: string;
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  occasion?: string;
  specialRequests?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  isOpen: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  speciality: string;
}

export interface WhyChooseUsItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export type FilterState = {
  category: MenuCategory | "all";
  search: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  sortBy: "default" | "price-asc" | "price-desc" | "rating" | "popular";
};