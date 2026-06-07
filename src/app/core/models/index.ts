/* ============================================
   DATA MODELS — Sri Devi Family Restaurant
   ============================================ */

// --- Media System ---
export type MediaType = 'image' | 'video';

export interface MediaAsset {
  media_type: MediaType;
  media_url: string;
}

// --- Brand Settings ---
export interface BrandSettings {
  restaurant_name: string;
  tagline: string;
  logo_url: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  youtube: string;
  google_maps_url: string;
  opening_hours: string;
}

// --- App Settings (CMS Toggle) ---
export interface AppSetting {
  key: string;
  value: string;
}

// --- Hero Items ---
export interface HeroItem {
  id: string;
  title: string;
  subtitle: string;
  media: MediaAsset;
  display_order: number;
  active: boolean;
}

// --- Today's Specials ---
export interface TodaysSpecial {
  id: string;
  dish_name: string;
  short_description: string;
  media: MediaAsset;
  active: boolean;
}

// --- Featured Items ---
export interface FeaturedItem {
  id: string;
  name: string;
  description: string;
  media: MediaAsset;
  chef_note: string;
  badge: string;
  active: boolean;
}

// --- Categories ---
export interface Category {
  id: string;
  name: string;
  icon_url: string;
  cover: MediaAsset;
  active: boolean;
}

// --- Veg Type & Spice Level ---
export type VegType = 'veg' | 'non-veg' | 'egg';

export type SpiceLevel = 'mild' | 'medium' | 'hot' | 'extra-hot';

// --- Menu Items ---
export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  quantity: string;
  serving: string;
  ingredients: string;
  spice_level: SpiceLevel;
  veg_type: VegType;
  media: MediaAsset;
  active: boolean;
}

// --- Gallery ---
export interface GalleryItem {
  id: string;
  media: MediaAsset;
  category: string;
  active: boolean;
}

// --- Experience Items ---
export interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  media: MediaAsset;
  category: string;
  display_order: number;
  active: boolean;
}

// --- Reviews ---
export interface Review {
  id: string;
  customer_name: string;
  review: string;
  rating: number;
  active: boolean;
}
