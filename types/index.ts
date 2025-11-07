// Water station types
export interface WaterStation {
  id: string;
  name: string;
  nameEn: string;
  latitude: number;
  longitude: number;
  address: string;
  addressEn: string;
  type: 'public' | 'restaurant' | 'cafe' | 'hotel' | 'station' | 'other';
  brand?: string;
  openingHours?: string;
  description?: string;
  descriptionEn?: string;
  image?: string;
  verified: boolean;
  addedAt: string;
  refillCount: number;
}

// User stats for eco-tracking
export interface UserStats {
  totalRefills: number;
  bottlesSaved: number;
  co2Saved: number; // in kg
  plasticSaved: number; // in grams
  lastRefillDate?: string;
}

// Filter options
export interface FilterOptions {
  types: WaterStation['type'][];
  verified: boolean | null;
  brands: string[];
  openNow: boolean;
}

// Share options
export interface ShareData {
  title: string;
  text: string;
  url: string;
}
