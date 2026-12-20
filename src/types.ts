export type DiamondOrigin = 'Natural' | 'Lab Grown';

export type Category = 'Rings' | 'Pendants' | 'Earrings' | 'Bracelets';

export type SettingStyle =
  | 'Solitaire'
  | 'Halo'
  | 'Side Stone'
  | 'Trilogy'
  | 'Under Halo'
  | 'Toi-et-Moi'
  | 'Gemstone';

export type DiamondShape =
  | 'Round'
  | 'Oval'
  | 'Emerald'
  | 'Pear'
  | 'Radiant'
  | 'Princess'
  | 'Marquise'
  | 'Heart'
  | 'Cushion';

export type MetalOption =
  | 'Platinum'
  | '18K Yellow Gold'
  | '18K White Gold'
  | '18K Rose Gold';

export type AvailabilityStatus = 'Ready to Ship' | 'Made to Order';

export type PriceRangeKey = 'all' | 'under-10k' | '10k-20k' | '20k-35k' | 'over-35k';

export type CaratBucket =
  | '0.5 CT'
  | '0.75 CT'
  | '1.0 CT'
  | '1.2 CT'
  | '1.5 CT'
  | '2.0 CT'
  | '2.5 CT'
  | '3.0+ CT';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type ArtworkVariant =
  | 'photo-ring-emerald'
  | 'photo-pendant-pear'
  | 'photo-earrings-round'
  | 'photo-bracelet-tennis'
  | 'plate-oval-halo'
  | 'plate-round-trilogy'
  | 'plate-pear-toietmoi'
  | 'plate-marquise-sidestone'
  | 'plate-cushion-underhalo'
  | 'plate-gemstone-emerald'
  | 'plate-princess-solitaire'
  | 'plate-radiant-pendant';

export interface ProductSpecGroup {
  diamondDetails: string;
  metalAndMaterial: string;
  dimensionsAndWeight: string;
  craftsmanship: string;
  certification: string;
  shippingAndReturns: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  priceAed: number;
  origin: DiamondOrigin;
  category: Category;
  setting?: SettingStyle;
  shape: DiamondShape;
  caratLabel: string;
  caratBucket: CaratBucket;
  availability: AvailabilityStatus;
  featuredGroup: 'ready-to-ship' | 'catalog' | 'collection';
  collectionGroup?: string;
  shortDescription: string;
  description: string;
  availableMetals: MetalOption[];
  availableSizes?: string[];
  imageUrl?: string;
  artwork: ArtworkVariant;
  galleryArtworks: ArtworkVariant[];
  specs: ProductSpecGroup;
  accentStoneColor?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  label: string;
  imageUrl?: string;
  visualId: 'guide-4cs' | 'natural-lab' | 'ring-settings' | 'diamond-shapes' | 'bespoke-process' | 'care-storage';
  paragraphs: string[];
}

export interface CartItem {
  productId: string;
  metal: MetalOption;
  size?: string;
  quantity: number;
}

export interface FilterState {
  category: Category | 'all';
  origin: DiamondOrigin | 'all';
  setting: SettingStyle | 'all';
  shape: DiamondShape | 'all';
  metal: MetalOption | 'all';
  carat: CaratBucket | 'all';
  priceRange: PriceRangeKey;
  availability: AvailabilityStatus | 'all';
  collectionGroup?: string;
  searchQuery: string;
  sortBy: SortOption;
}

export type RouteView =
  | { page: 'home' }
  | { page: 'collection'; title?: string; description?: string }
  | { page: 'product'; productId: string }
  | { page: 'wishlist' };

export type LocaleCode = 'en-AED' | 'ar-AED' | 'en-GBP' | 'en-USD' | 'en-EUR';

export interface LocaleOption {
  code: LocaleCode;
  label: string;
  language: 'en' | 'ar';
  currency: 'AED' | 'GBP' | 'USD' | 'EUR';
  flag: 'AE' | 'GB' | 'US' | 'EU';
  dir: 'ltr' | 'rtl';
}

export type LegalPolicyKey = 'privacy' | 'terms' | 'shipping' | 'returns';
