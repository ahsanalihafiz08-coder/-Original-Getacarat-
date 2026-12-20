import type {
  Article,
  CaratBucket,
  Category,
  DiamondOrigin,
  DiamondShape,
  FilterState,
  LegalPolicyKey,
  LocaleOption,
  MetalOption,
  Product,
  SettingStyle,
} from '../types';
import {
  CURATED_COLLECTION_PRODUCTS,
  EDITORIAL_LABGROWN_IMAGE,
  EDITORIAL_STORY_IMAGE,
  JOURNAL_IMAGES,
} from './curatedItems';

import heroCampaignImg from '../assets/images/hero_campaign_jewellery_1797762401080.jpg';
import categoryRingImg from '../assets/images/category_ring_emerald_1797762399882.jpg';
import categoryPendantImg from '../assets/images/category_pendant_pear_1797762399921.jpg';
import categoryEarringsImg from '../assets/images/category_earrings_round_1797762399460.jpg';
import categoryBraceletImg from '../assets/images/category_bracelet_tennis_1797762401562.jpg';
import boutiqueInteriorImg from '../assets/images/boutique_interior_dubai_1797762402798.jpg';

import rts1Img from '../assets/images/featured/rts-1.jpg';
import rts2Img from '../assets/images/featured/rts-2.jpg';
import rts3Img from '../assets/images/featured/rts-3.jpg';
import rts4Img from '../assets/images/featured/rts-4.jpg';
import rts5Img from '../assets/images/featured/rts-5.jpg';
import rts6Img from '../assets/images/featured/rts-6.jpg';

import pc1Img from '../assets/images/featured/pc-1.jpg';
import pc2Img from '../assets/images/featured/pc-2.jpg';
import pc3Img from '../assets/images/featured/pc-3.jpg';
import pc4Img from '../assets/images/featured/pc-4.jpg';
import pc5Img from '../assets/images/featured/pc-5.jpg';
import pc6Img from '../assets/images/featured/pc-6.jpg';

export const BRAND_NAME = 'GrtACarat';
export const BRAND_PHONE_DISPLAY = '+1 (305) 606-8804';
export const BRAND_PHONE_TEL = 'tel:+13056068804';
export const BRAND_WHATSAPP_URL = 'https://wa.me/13056068804';
export const BRAND_ADDRESS = '36 NE First St, Miami FL 33132, suite 812, United States';
export const BRAND_EMAIL = 'Alexandramoren566@ymail.com';
export const BRAND_EMAIL_MAILTO = 'mailto:Alexandramoren566@ymail.com';
export const BRAND_INSTAGRAM_URL = 'https://www.instagram.com/getacarat?dmpr=YWZtMjY3ZjA2ZzZy';
export const BRAND_FACEBOOK_URL = 'https://www.facebook.com/getacarat';
export const HERO_VIDEO_URL = 'https://res.cloudinary.com/o82tprxi/video/upload/v1797484696/Create_UGC_video_storyboard_b794f4a4.mp4';

export const ASSETS = {
  heroCampaign: heroCampaignImg,
  categoryRing: categoryRingImg,
  categoryPendant: categoryPendantImg,
  categoryEarrings: categoryEarringsImg,
  categoryBracelet: categoryBraceletImg,
  boutiqueInterior: boutiqueInteriorImg,
  editorialStory: EDITORIAL_STORY_IMAGE,
  editorialLabGrown: EDITORIAL_LABGROWN_IMAGE,
} as const;

export const SETTING_STYLES: SettingStyle[] = [
  'Solitaire',
  'Halo',
  'Side Stone',
  'Trilogy',
  'Under Halo',
  'Toi-et-Moi',
  'Gemstone',
];

export const DIAMOND_SHAPES: DiamondShape[] = [
  'Round',
  'Oval',
  'Emerald',
  'Pear',
  'Radiant',
  'Princess',
  'Marquise',
  'Heart',
  'Cushion',
];

export const ALL_CARATS: CaratBucket[] = [
  '0.5 CT',
  '0.75 CT',
  '1.0 CT',
  '1.2 CT',
  '1.5 CT',
  '2.0 CT',
  '2.5 CT',
  '3.0+ CT',
];

const firstImageFor = (groupKey: string, fallback: string) =>
  CURATED_COLLECTION_PRODUCTS.find((p) => p.collectionGroup === groupKey)?.imageUrl ?? fallback;

export const CATEGORIES: { name: Category; description: string; image: string }[] = [
  {
    name: 'Rings',
    description: 'Solitaires, halos & signature bands',
    image: firstImageFor('category:Rings', ASSETS.categoryRing),
  },
  {
    name: 'Pendants',
    description: 'Refined drops in fine gold chains',
    image: firstImageFor('category:Pendants', ASSETS.categoryPendant),
  },
  {
    name: 'Earrings',
    description: 'Brilliant studs & luminous pairs',
    image: firstImageFor('category:Earrings', ASSETS.categoryEarrings),
  },
  {
    name: 'Bracelets',
    description: 'Fluid lines crafted for daily poise',
    image: firstImageFor('category:Bracelets', ASSETS.categoryBracelet),
  },
];

export const ALL_METALS: MetalOption[] = [
  'Platinum',
  '18K Yellow Gold',
  '18K White Gold',
  '18K Rose Gold',
];

export const STANDARD_RING_SIZES = ['48', '50', '52', '54', '56', '58'];

export const INITIAL_FILTERS: FilterState = {
  category: 'all',
  origin: 'all',
  setting: 'all',
  shape: 'all',
  metal: 'all',
  carat: 'all',
  priceRange: 'all',
  availability: 'all',
  collectionGroup: undefined,
  searchQuery: '',
  sortBy: 'featured',
};

const SHOWCASE_PRODUCTS: Product[] = [
  // Section 09: 6 Curated Ready-to-Ship Selection (photo-matched)
  {
    id: 'rgd-01',
    slug: 'round-yellow-gold-solitaire-ring',
    name: 'Aurelia Round Solitaire Ring',
    priceAed: 16800,
    origin: 'Natural',
    category: 'Rings',
    setting: 'Solitaire',
    shape: 'Round',
    caratLabel: '1.2 CT',
    caratBucket: '1.2 CT',
    availability: 'Ready to Ship',
    featuredGroup: 'ready-to-ship',
    imageUrl: rts1Img,
    shortDescription: 'A classic round brilliant diamond secured in six sculpted prongs on a polished 18K yellow gold band.',
    description:
      'Designed around timeless proportion, the Aurelia Solitaire pairs a sparkling round brilliant natural diamond with a smooth, solid 18K yellow gold shank. Six refined prongs cradle the stone cleanly to maximize light return from every angle.',
    availableMetals: ['18K Yellow Gold', '18K White Gold', 'Platinum'],
    availableSizes: ['50', '52', '54', '56'],
    artwork: 'plate-princess-solitaire',
    galleryArtworks: ['plate-princess-solitaire', 'photo-ring-emerald'],
    specs: {
      diamondDetails: 'Natural round brilliant diamond · 1.2 ct center stone · Further grading details provided on request.',
      metalAndMaterial: '18K Yellow Gold (also available in 18K White Gold or Platinum).',
      dimensionsAndWeight: 'Exact band width and total weight confirmed per selected ring size.',
      craftsmanship: 'Six-prong basket hand-finished with a softly rounded comfort interior.',
      certification: 'Not provided online · Certification details shared during consultation where applicable.',
      shippingAndReturns: 'Complimentary insured delivery on eligible orders. Contact GrtACarat for return terms.',
    },
  },
  {
    id: 'rgd-02',
    slug: 'emerald-halo-pave-ring',
    name: 'Lumina Emerald Halo Ring',
    priceAed: 19400,
    origin: 'Natural',
    category: 'Rings',
    setting: 'Halo',
    shape: 'Emerald',
    caratLabel: '1.5 CT',
    caratBucket: '1.5 CT',
    availability: 'Ready to Ship',
    featuredGroup: 'ready-to-ship',
    imageUrl: rts2Img,
    shortDescription: 'A crisp step-cut emerald diamond encircled by a micro-pavé halo with diamond-set white gold shoulders.',
    description:
      'Combining crisp architectural lines with dazzling brilliance, the Lumina Halo frames an elongated emerald-cut natural diamond in a calibrated micro-pavé halo. Delicate pavé diamonds cascade along the sleek white metal band for luminous continuity.',
    availableMetals: ['Platinum', '18K White Gold'],
    availableSizes: ['48', '50', '52', '54', '56'],
    artwork: 'plate-oval-halo',
    galleryArtworks: ['plate-oval-halo', 'photo-ring-emerald'],
    specs: {
      diamondDetails: 'Natural emerald-cut center diamond · 1.5 ct with micro-pavé halo and band accents.',
      metalAndMaterial: 'Platinum or 18K White Gold.',
      dimensionsAndWeight: 'Exact band width and halo dimensions confirmed per selected ring size.',
      craftsmanship: 'Hand-set micro-pavé halo contoured precisely around the emerald-cut corners.',
      certification: 'Not provided online · Certification details shared during consultation where applicable.',
      shippingAndReturns: 'Complimentary insured delivery on eligible orders. Secure presentation packaging included.',
    },
  },
  {
    id: 'rgd-03',
    slug: 'round-halo-pave-ring',
    name: 'Celeste Round Halo Ring',
    priceAed: 15800,
    origin: 'Natural',
    category: 'Rings',
    setting: 'Halo',
    shape: 'Round',
    caratLabel: '1.0 CT',
    caratBucket: '1.0 CT',
    availability: 'Ready to Ship',
    featuredGroup: 'ready-to-ship',
    imageUrl: rts3Img,
    shortDescription: 'A luminous round brilliant diamond framed by a fine diamond halo and sparkling pavé band in white metal.',
    description:
      'Effortlessly radiant, the Celeste Ring encircles a classic round brilliant natural diamond with a delicate halo of petite accent stones. Micro-pavé shoulders lend refined shimmer while maintaining an airy, graceful profile.',
    availableMetals: ['18K White Gold', 'Platinum'],
    availableSizes: ['48', '50', '52', '54', '56'],
    artwork: 'plate-oval-halo',
    galleryArtworks: ['plate-oval-halo', 'plate-round-trilogy'],
    specs: {
      diamondDetails: 'Natural round brilliant diamond · 1.0 ct center with pavé halo and band accents.',
      metalAndMaterial: '18K White Gold or Platinum.',
      dimensionsAndWeight: 'Exact basket depth and band profile provided on request.',
      craftsmanship: 'Low-set shared-prong halo built for seamless light reflection.',
      certification: 'Not provided online · Certification details shared during consultation where applicable.',
      shippingAndReturns: 'Complimentary insured delivery on eligible orders.',
    },
  },
  {
    id: 'rgd-04',
    slug: 'pear-halo-rose-gold-ring',
    name: 'Solaire Pear Halo Ring',
    priceAed: 17200,
    origin: 'Natural',
    category: 'Rings',
    setting: 'Halo',
    shape: 'Pear',
    caratLabel: '1.2 CT',
    caratBucket: '1.2 CT',
    availability: 'Ready to Ship',
    featuredGroup: 'ready-to-ship',
    imageUrl: rts4Img,
    shortDescription: 'A romantic pear-cut diamond framed by a delicate halo on a sleek polished 18K rose gold band.',
    description:
      'Soft warmth meets teardrop elegance in the Solaire Pear Halo Ring. A finely matched pavé halo accentuates the elongated silhouette of the pear-shaped diamond, balanced effortlessly on a smooth, high-polished 18K rose gold band.',
    availableMetals: ['18K Rose Gold', '18K Yellow Gold', 'Platinum'],
    availableSizes: ['48', '50', '52', '54', '56'],
    artwork: 'plate-oval-halo',
    galleryArtworks: ['plate-oval-halo', 'plate-pear-toietmoi'],
    specs: {
      diamondDetails: 'Natural pear-shaped diamond · 1.2 ct center stone with fine diamond halo.',
      metalAndMaterial: '18K Rose Gold (also available in 18K Yellow Gold or Platinum).',
      dimensionsAndWeight: 'Exact halo width and band thickness confirmed upon enquiry.',
      craftsmanship: 'Contoured halo crafted with a protective tip prong for the pear point.',
      certification: 'Not provided online · Certification details shared during consultation where applicable.',
      shippingAndReturns: 'Complimentary insured delivery on eligible orders.',
    },
  },
  {
    id: 'rgd-05',
    slug: 'cushion-halo-yellow-gold-ring',
    name: 'Seraphina Cushion Halo Ring',
    priceAed: 14900,
    origin: 'Lab Grown',
    category: 'Rings',
    setting: 'Halo',
    shape: 'Cushion',
    caratLabel: '1.5 CT',
    caratBucket: '1.5 CT',
    availability: 'Ready to Ship',
    featuredGroup: 'ready-to-ship',
    imageUrl: rts5Img,
    shortDescription: 'A softly pillowed cushion-cut diamond encircled by a sparkling halo with pavé-set 18K yellow gold shoulders.',
    description:
      'Blending vintage warmth with modern precision, the Seraphina Cushion Halo surrounds a luminous lab-grown cushion diamond with delicate pavé accents in glowing 18K yellow gold. Diamond-lined shoulders complete the balanced brilliance.',
    availableMetals: ['18K Yellow Gold', '18K White Gold', 'Platinum'],
    availableSizes: ['48', '50', '52', '54', '56'],
    artwork: 'plate-cushion-underhalo',
    galleryArtworks: ['plate-cushion-underhalo', 'plate-oval-halo'],
    specs: {
      diamondDetails: 'Lab-grown cushion center diamond · 1.5 ct with fine surrounding halo and shoulder pavé.',
      metalAndMaterial: '18K Yellow Gold (also available in 18K White Gold or Platinum).',
      dimensionsAndWeight: 'Exact ring width and halo measurement confirmed upon selection.',
      craftsmanship: 'Micro-pavé halo and claw prongs contoured softly around the cushion corners.',
      certification: 'Not provided online · Certification details shared during consultation where applicable.',
      shippingAndReturns: 'Complimentary insured delivery on eligible orders.',
    },
  },
  {
    id: 'rgd-06',
    slug: 'oval-halo-solitaire-band-ring',
    name: 'Vespera Oval Halo Ring',
    priceAed: 14200,
    origin: 'Lab Grown',
    category: 'Rings',
    setting: 'Halo',
    shape: 'Oval',
    caratLabel: '1.5 CT',
    caratBucket: '1.5 CT',
    availability: 'Ready to Ship',
    featuredGroup: 'ready-to-ship',
    imageUrl: rts6Img,
    shortDescription: 'An elongated oval diamond framed by a luminous pavé halo atop a clean polished platinum band.',
    description:
      'Calm simplicity balances brilliant framing in the Vespera Oval Halo Ring. A crisp pavé halo magnifies the graceful elongation of the oval lab-grown diamond while a sleek, unadorned platinum band keeps the focus entirely on the crown.',
    availableMetals: ['Platinum', '18K White Gold'],
    availableSizes: ['48', '50', '52', '54', '56'],
    artwork: 'plate-oval-halo',
    galleryArtworks: ['plate-oval-halo', 'photo-ring-emerald'],
    specs: {
      diamondDetails: 'Lab-grown oval center diamond · 1.5 ct with surrounding micro-pavé halo.',
      metalAndMaterial: 'Platinum or 18K White Gold.',
      dimensionsAndWeight: 'Exact halo length and shank width confirmed during enquiry.',
      craftsmanship: 'Balanced gallery designed for comfortable wear and flush wedding-band pairing.',
      certification: 'Not provided online · Certification details shared during consultation where applicable.',
      shippingAndReturns: 'Complimentary insured delivery on eligible orders.',
    },
  },

  // Section 11: 6 Additional Catalog Showcase Pieces ("Pieces to Treasure Forever" — photo-matched)
  {
    id: 'rgd-07',
    slug: 'oval-six-prong-platinum-solitaire',
    name: 'Maison Oval Solitaire Ring',
    priceAed: 21800,
    origin: 'Natural',
    category: 'Rings',
    setting: 'Solitaire',
    shape: 'Oval',
    caratLabel: '1.5 CT',
    caratBucket: '1.5 CT',
    availability: 'Made to Order',
    featuredGroup: 'catalog',
    imageUrl: pc1Img,
    shortDescription: 'An elongated oval diamond poised in six sleek prongs on a mirror-polished platinum band.',
    description:
      'Minimalist architecture at its purest, the Maison Oval Solitaire elevates a natural oval brilliant diamond above a smooth, solid platinum band. Six slender prongs preserve clean symmetry while framing the luminous oval silhouette.',
    availableMetals: ['Platinum', '18K White Gold'],
    availableSizes: ['50', '52', '54', '56', '58'],
    artwork: 'plate-oval-halo',
    galleryArtworks: ['plate-oval-halo', 'plate-princess-solitaire'],
    specs: {
      diamondDetails: 'Natural oval brilliant diamond · 1.5 ct center stone.',
      metalAndMaterial: 'Platinum or 18K White Gold.',
      dimensionsAndWeight: 'Not provided online · Proportions tailored to selected finger size.',
      craftsmanship: 'Six hand-sculpted prongs securing the stone in an open light-welcoming gallery.',
      certification: 'Not provided online · Details confirmed prior to order finalization.',
      shippingAndReturns: 'Made-to-order timelines confirmed at consultation. Insured delivery included on eligible orders.',
    },
  },
  {
    id: 'rgd-08',
    slug: 'pear-pave-side-stone-ring',
    name: 'Elise Pear Pavé Ring',
    priceAed: 16400,
    origin: 'Lab Grown',
    category: 'Rings',
    setting: 'Side Stone',
    shape: 'Pear',
    caratLabel: '1.5 CT',
    caratBucket: '1.5 CT',
    availability: 'Made to Order',
    featuredGroup: 'catalog',
    imageUrl: pc2Img,
    shortDescription: 'A radiant pear-cut diamond set atop delicate pavé-accented shoulders in cool 18K white gold.',
    description:
      'Graceful and contemporary, the Elise Pear Ring highlights a finely proportioned teardrop lab-grown diamond secured with protective prongs. Sparkling pavé accent stones line each slender shoulder for quiet brilliance along the hand.',
    availableMetals: ['18K White Gold', 'Platinum'],
    availableSizes: ['48', '50', '52', '54', '56'],
    artwork: 'plate-marquise-sidestone',
    galleryArtworks: ['plate-marquise-sidestone', 'plate-pear-toietmoi'],
    specs: {
      diamondDetails: 'Lab-grown pear-cut center diamond · 1.5 ct with pavé side-stone shoulders.',
      metalAndMaterial: '18K White Gold or Platinum.',
      dimensionsAndWeight: 'Not provided online · Band measurements confirmed upon enquiry.',
      craftsmanship: 'Delicate pavé shoulders with a sleek protective gallery around the pear girdle.',
      certification: 'Not provided online · Details shared during private consultation.',
      shippingAndReturns: 'Insured delivery on eligible orders.',
    },
  },
  {
    id: 'rgd-09',
    slug: 'oval-tapered-baguette-trilogy-ring',
    name: 'Celine Oval Trilogy Ring',
    priceAed: 23900,
    origin: 'Natural',
    category: 'Rings',
    setting: 'Trilogy',
    shape: 'Oval',
    caratLabel: '2.0 CTW',
    caratBucket: '2.0 CT',
    availability: 'Made to Order',
    featuredGroup: 'catalog',
    imageUrl: pc3Img,
    shortDescription: 'An oval center diamond flanked by crisp tapered baguette side stones on warm 18K yellow gold.',
    description:
      'Classic three-stone elegance meets refined warm tones in the Celine Trilogy. An elongated natural oval diamond is flanked by sleek tapered baguette accents set smoothly into a solid 18K yellow gold band.',
    availableMetals: ['18K Yellow Gold', 'Platinum', '18K White Gold'],
    availableSizes: ['50', '52', '54', '56'],
    artwork: 'plate-round-trilogy',
    galleryArtworks: ['plate-round-trilogy', 'plate-oval-halo'],
    specs: {
      diamondDetails: 'Natural oval center diamond with tapered baguette side diamonds · 2.0 ctw total.',
      metalAndMaterial: '18K Yellow Gold (also available in Platinum or 18K White Gold).',
      dimensionsAndWeight: 'Not provided online · Side-stone ratios tailored to center carat.',
      craftsmanship: 'Precision bar-and-prong setting aligning each tapered baguette cleanly beside the oval.',
      certification: 'Not provided online · Details shared during consultation.',
      shippingAndReturns: 'Insured delivery on eligible orders.',
    },
  },
  {
    id: 'rgd-10',
    slug: 'emerald-trilogy-platinum-ring',
    name: 'Paloma Emerald Trilogy Ring',
    priceAed: 26500,
    origin: 'Lab Grown',
    category: 'Rings',
    setting: 'Trilogy',
    shape: 'Emerald',
    caratLabel: '2.5 CTW',
    caratBucket: '2.5 CT',
    availability: 'Made to Order',
    featuredGroup: 'catalog',
    imageUrl: pc4Img,
    shortDescription: 'A crisp step-cut emerald diamond flanked by symmetrical trapezoid side stones in polished platinum.',
    description:
      'Hall-of-mirrors clarity takes center stage in the Paloma Emerald Trilogy. Flanked by perfectly matched step-cut side diamonds, this three-stone platinum composition delivers unmistakable architectural poise and timeless symmetry.',
    availableMetals: ['Platinum', '18K White Gold'],
    availableSizes: ['48', '50', '52', '54', '56'],
    artwork: 'plate-round-trilogy',
    galleryArtworks: ['plate-round-trilogy', 'photo-ring-emerald'],
    specs: {
      diamondDetails: 'Lab-grown emerald-cut center with matched step-cut side stones · 2.5 ctw total.',
      metalAndMaterial: 'Platinum or 18K White Gold.',
      dimensionsAndWeight: 'Not provided online · Exact height confirmed prior to production.',
      craftsmanship: 'Double-refined corner prongs built for seamless step-cut harmony.',
      certification: 'Not provided online · Details shared during consultation.',
      shippingAndReturns: 'Insured delivery on eligible orders.',
    },
  },
  {
    id: 'rgd-11',
    slug: 'round-pave-rose-gold-ring',
    name: 'Verona Round Pavé Ring',
    priceAed: 15200,
    origin: 'Natural',
    category: 'Rings',
    setting: 'Side Stone',
    shape: 'Round',
    caratLabel: '1.2 CT',
    caratBucket: '1.2 CT',
    availability: 'Made to Order',
    featuredGroup: 'catalog',
    imageUrl: pc5Img,
    shortDescription: 'A sparkling four-prong round brilliant diamond paired with fine micro-pavé shoulders in 18K rose gold.',
    description:
      'Warm blush gold accentuates pure white brilliance in the Verona Pavé Ring. A crisp round natural diamond rests in four delicate prongs above a slender 18K rose gold band accented with shimmering side diamonds.',
    availableMetals: ['18K Rose Gold', '18K Yellow Gold', 'Platinum'],
    availableSizes: ['50', '52', '54', '56'],
    artwork: 'plate-marquise-sidestone',
    galleryArtworks: ['plate-marquise-sidestone', 'plate-round-trilogy'],
    specs: {
      diamondDetails: 'Natural round brilliant center diamond · 1.2 ct with micro-pavé band accents.',
      metalAndMaterial: '18K Rose Gold (also available in 18K Yellow Gold or Platinum).',
      dimensionsAndWeight: 'Not provided online · Exact shoulder width confirmed upon enquiry.',
      craftsmanship: 'Fine French-pavé shoulders tapering cleanly beneath the four-prong crown.',
      certification: 'Not provided online · Verification details provided before final confirmation.',
      shippingAndReturns: 'Insured delivery on eligible orders.',
    },
  },
  {
    id: 'rgd-12',
    slug: 'cushion-pear-trilogy-platinum-ring',
    name: 'Noemi Cushion Trilogy Ring',
    priceAed: 22900,
    origin: 'Lab Grown',
    category: 'Rings',
    setting: 'Trilogy',
    shape: 'Cushion',
    caratLabel: '2.0 CTW',
    caratBucket: '2.0 CT',
    availability: 'Made to Order',
    featuredGroup: 'catalog',
    imageUrl: pc6Img,
    shortDescription: 'A softly pillowed cushion center diamond accompanied by matched pear-shaped side stones in platinum.',
    description:
      'Sculpted in gleaming platinum, the Noemi Trilogy unites a pillowed cushion lab-grown diamond with gracefully angled pear side stones. Elevated gallery baskets bring light through every facet while framing a balanced heirloom silhouette.',
    availableMetals: ['Platinum', '18K White Gold'],
    availableSizes: ['48', '50', '52', '54', '56', '58'],
    artwork: 'plate-round-trilogy',
    galleryArtworks: ['plate-round-trilogy', 'plate-cushion-underhalo'],
    specs: {
      diamondDetails: 'Lab-grown cushion center with matched pear side diamonds · 2.0 ctw total.',
      metalAndMaterial: 'Platinum or 18K White Gold.',
      dimensionsAndWeight: 'Not provided online · Confirmed per selected finger size.',
      craftsmanship: 'Articulated three-stone gallery engineered to sit flush beside wedding bands.',
      certification: 'Not provided online · Details shared during consultation.',
      shippingAndReturns: 'Insured delivery on eligible orders.',
    },
  },
];

export const PRODUCTS: Product[] = [...SHOWCASE_PRODUCTS, ...CURATED_COLLECTION_PRODUCTS];

export function countProductsForGroup(groupKey: string, origin?: DiamondOrigin | 'all'): number {
  return CURATED_COLLECTION_PRODUCTS.filter((p) => {
    if (p.collectionGroup !== groupKey) return false;
    if (origin && origin !== 'all' && p.origin !== origin) return false;
    return true;
  }).length;
}

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    slug: 'polishing-and-caring-for-diamond-earrings',
    title: 'Polishing & Caring for Fine Diamond Earrings',
    excerpt: 'Inside the jeweller’s bench: how careful polishing and regular checks preserve brilliance over time.',
    readTime: '4 min read',
    label: 'Atelier Journal',
    imageUrl: JOURNAL_IMAGES[0],
    visualId: 'care-storage',
    paragraphs: [
      'Even the finest pair of diamond earrings collects fine traces of cosmetics, skincare oils, and dust during everyday wear. Careful cleaning and periodic bench polishing restore crisp surface lustre and bring back bright light reflection.',
      'At the workbench, jewellers inspect prong tips, butterfly clasps, and basket seating under magnification before finishing precious metal surfaces with soft buffing compounds suited to gold or platinum.',
      'At home, a brief soak in warm water with a drop of mild soap and a soft-bristle brush keeps diamonds radiant between professional salon checks at GrtACarat.',
    ],
  },
  {
    id: 'art-2',
    slug: 'from-hand-sketch-to-finished-jewellery',
    title: 'From Initial Sketch to Wearable Form',
    excerpt: 'Explore how hand-drawn design studies translate proportions, balance, and personal story into metal.',
    readTime: '5 min read',
    label: 'Atelier Journal',
    imageUrl: JOURNAL_IMAGES[1],
    visualId: 'bespoke-process',
    paragraphs: [
      'Every memorable piece begins as a thoughtful line on paper. Sketching allows designers to test silhouette, weight balance, and how a piece catches natural light before a single gram of gold is shaped.',
      'During the drawing phase, band widths, curve transitions, and stone heights are adjusted quietly until the proportions feel effortless from overhead and in profile.',
      'Whether commissioning a signature ring or adapting an heirloom idea, reviewing these initial drawings establishes clarity and confidence before CAD modelling and crafting begin.',
    ],
  },
  {
    id: 'art-3',
    slug: 'gemologist-guide-inspecting-loose-diamonds',
    title: 'Inspecting Loose Diamonds Under Magnification',
    excerpt: 'What gemologists observe when assessing cut symmetry, surface clarity, and natural light performance.',
    readTime: '6 min read',
    label: 'Atelier Journal',
    imageUrl: JOURNAL_IMAGES[2],
    visualId: 'guide-4cs',
    paragraphs: [
      'Viewing loose diamonds side by side reveals subtleties that numbers on a sheet cannot fully express. Under balanced lighting and magnification, gemologists examine facet alignment, girdle finish, symmetry, and internal clarity characteristics.',
      'While carat weight defines physical mass, cut proportion determines how brightly a stone returns white light and coloured fire to the eye.',
      'At GrtACarat, personal consultations invite you to compare natural and lab-grown stones directly so your choice reflects what genuinely speaks to you.',
    ],
  },
  {
    id: 'art-4',
    slug: 'designing-a-bespoke-engagement-ring',
    title: 'Drawing the Blueprint of Your Engagement Ring',
    excerpt: 'Key decisions in engagement ring sketching—from prong architecture to pairing with wedding bands.',
    readTime: '5 min read',
    label: 'Atelier Journal',
    imageUrl: JOURNAL_IMAGES[3],
    visualId: 'ring-settings',
    paragraphs: [
      'Sketching an engagement ring connects aesthetic preference with everyday wearability. Decisions like low-profile vs. cathedral galleries, claw vs. round prongs, and tapered shoulders all shape the finished character.',
      'Equally important is planning how a future wedding band will sit beside the engagement setting—either flush beneath an elevated mount or softly contoured around a lower basket.',
      'Working through these details during bespoke illustration ensures the final ring feels thoughtfully balanced for decades of daily wear.',
    ],
  },
  {
    id: 'art-5',
    slug: 'reviewing-diamond-shape-and-proportion',
    title: 'Comparing Diamond Shapes & Ratios on Paper',
    excerpt: 'How length-to-width ratios and facet styles give each diamond silhouette its unmistakable voice.',
    readTime: '5 min read',
    label: 'Atelier Journal',
    imageUrl: JOURNAL_IMAGES[4],
    visualId: 'diamond-shapes',
    paragraphs: [
      'Two diamonds of identical carat weight can look remarkably different once cut and proportion are compared. Elongated shapes—such as oval, emerald, pear, and marquise—often create graceful visual presence along the hand.',
      'Step cuts reveal crisp linear reflections that emphasize clarity, whereas brilliant cuts break light into lively shimmering facets.',
      'Reviewing shape outlines and ratio sketches together simplifies choosing between classic round symmetry and expressive fancy cuts.',
    ],
  },
  {
    id: 'art-6',
    slug: 'choosing-precious-metals-platinum-and-gold',
    title: 'Platinum, White, Yellow & Rose Gold Compared',
    excerpt: 'A practical overview of tone, wear characteristics, and pairing each alloy with your chosen diamond.',
    readTime: '4 min read',
    label: 'Atelier Journal',
    imageUrl: JOURNAL_IMAGES[5],
    visualId: 'natural-lab',
    paragraphs: [
      'Selecting the metal tone shapes the entire mood of a ring band. Platinum offers dense cool-white durability and develops a soft satin patina over time, while 18K white gold provides crisp luminous brightness.',
      '18K yellow gold brings enduring warmth and rich contrast beside white diamonds and vivid gemstones. Meanwhile, 18K rose gold introduces a gentle blush tone created by blending pure gold with fine copper alloys.',
      'Trying alloy sample bands against natural skin tones helps reveal which metal feels most harmonious for everyday wear.',
    ],
  },
];

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'en-AED', label: 'English / AED', language: 'en', currency: 'AED', flag: 'AE', dir: 'ltr' },
  { code: 'ar-AED', label: 'العربية / AED', language: 'ar', currency: 'AED', flag: 'AE', dir: 'rtl' },
  { code: 'en-GBP', label: 'English / GBP', language: 'en', currency: 'GBP', flag: 'GB', dir: 'ltr' },
  { code: 'en-USD', label: 'English / USD', language: 'en', currency: 'USD', flag: 'US', dir: 'ltr' },
  { code: 'en-EUR', label: 'English / EUR', language: 'en', currency: 'EUR', flag: 'EU', dir: 'ltr' },
];

export const LEGAL_POLICIES: Record<LegalPolicyKey, { title: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Information You Share',
        body: 'In this storefront demonstration, consultation form entries, wishlist selections, and shopping bag items stay locally in your browser. No personal details are transmitted to an external payment gateway or remote server.',
      },
      {
        heading: 'Direct Contact',
        body: `If you choose to reach GrtACarat via phone or WhatsApp (${BRAND_PHONE_DISPLAY}) or email (${BRAND_EMAIL}), your communication is handled directly through your device and chosen platform.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Informational Storefront',
        body: 'This website presents the GrtACarat collection, design silhouettes, and bespoke consultation workflow. Final stone availability, specifications, pricing in AED, and certification documentation are confirmed directly during enquiry.',
      },
      {
        heading: 'No Online Payment Processing',
        body: 'Online checkout operates in demonstration mode only. No payment card details are collected or charged through this website.',
      },
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    sections: [
      {
        heading: 'Insured Delivery',
        body: 'Complimentary insured delivery is available on eligible orders. Delivery timelines for Ready-to-Ship and Made-to-Order pieces are confirmed upon order review.',
      },
      {
        heading: 'Secure Packaging',
        body: 'Every piece is prepared in protective luxury presentation packaging prior to insured courier dispatch.',
      },
    ],
  },
  returns: {
    title: 'Returns Policy',
    sections: [
      {
        heading: 'Returns & Resizing Enquiries',
        body: `Because fine jewellery and bespoke creations require individual verification, please contact GrtACarat directly at ${BRAND_PHONE_DISPLAY} or ${BRAND_EMAIL} prior to returning any item or requesting a ring resizing.`,
      },
      {
        heading: 'Bespoke Commissions',
        body: 'Custom-commissioned pieces created to approved CAD specifications are reviewed individually under terms confirmed at the time of consultation.',
      },
    ],
  },
};

export function formatAed(amount: number): string {
  return `AED ${amount.toLocaleString('en-US')}`;
}
