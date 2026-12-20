import { FormEvent, useRef, useState } from 'react';
import { ArrowRight, Check, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import {
  ARTICLES,
  ASSETS,
  BRAND_ADDRESS,
  BRAND_EMAIL,
  BRAND_EMAIL_MAILTO,
  BRAND_FACEBOOK_URL,
  BRAND_INSTAGRAM_URL,
  BRAND_PHONE_DISPLAY,
  BRAND_PHONE_TEL,
  BRAND_WHATSAPP_URL,
  CATEGORIES,
  countProductsForGroup,
  DIAMOND_SHAPES,
  HERO_VIDEO_URL,
  SETTING_STYLES,
} from '../data/catalog';
import type { Article, Category, DiamondOrigin, DiamondShape, Product, SettingStyle } from '../types';
import { DiamondShapeIcon, FiveStarsArtwork, SettingLineIcon, WhatsAppIcon } from './DiamondIcons';
import { ArticleVisual, LabGrownFeatureVisual, ResilientImage, StoryCraftVisual } from './JewelleryArtwork';
import { ProductCard } from './ProductCard';

interface HomeSectionsProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onQuickView: (productId: string) => void;
  onOpenCollection: (opts?: {
    category?: Category | 'all';
    origin?: DiamondOrigin | 'all';
    setting?: SettingStyle | 'all';
    shape?: DiamondShape | 'all';
    availability?: 'Ready to Ship' | 'all';
    collectionGroup?: string;
    title?: string;
    description?: string;
  }) => void;
  onOpenArticle: (article: Article) => void;
}

function OriginToggle({
  value,
  onChange,
  ariaLabel,
}: {
  value: DiamondOrigin;
  onChange: (next: DiamondOrigin) => void;
  ariaLabel: string;
}) {
  return (
    <div
      className="relative inline-grid grid-cols-2 p-1 rounded-full bg-[#EAE2D6] border border-[#DFD5C5]"
      role="group"
      aria-label={ariaLabel}
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-[#2C221E] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          value === 'Lab Grown' ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      {(['Natural', 'Lab Grown'] as DiamondOrigin[]).map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={active}
            className={`relative z-10 px-5 h-9 rounded-full text-[11px] font-medium uppercase tracking-[0.09em] transition-colors duration-200 whitespace-nowrap ${
              active ? 'text-[#F8F5EF]' : 'text-[#2C221E] hover:text-[#7F6234]'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

const BESPOKE_STEPS = [
  { step: 'STEP 01', title: 'Personal Consultation', detail: 'Share your inspiration, preferred diamond silhouette, and metal tone in person or remotely.' },
  { step: 'STEP 02', title: '3D CAD Design', detail: 'Review balanced digital renderings depicting proportion, prong geometry, and setting profile.' },
  { step: 'STEP 03', title: 'Handcrafted Creation', detail: 'Selected stones are carefully mounted and finished with calm attention to tactile comfort.' },
  { step: 'STEP 04', title: 'Final Presentation', detail: 'Inspect your completed creation in protective presentation packaging before collection or delivery.' },
];

export function HomeSections({
  products,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onOpenCollection,
  onOpenArticle,
}: HomeSectionsProps) {
  const [styleOrigin, setStyleOrigin] = useState<DiamondOrigin>('Natural');
  const [categoryOrigin, setCategoryOrigin] = useState<DiamondOrigin>('Natural');
  const [shapeOrigin, setShapeOrigin] = useState<DiamondOrigin>('Natural');
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const bespokeFormRef = useRef<HTMLDivElement>(null);

  const handleToggleEnquiryForm = () => {
    setShowEnquiryForm((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          bespokeFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
      return next;
    });
  };

  // Bespoke form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [jewelleryType, setJewelleryType] = useState('Engagement Ring');
  const [contactMethod, setContactMethod] = useState('WhatsApp');
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const readyToShipProducts = products.filter((p) => p.featuredGroup === 'ready-to-ship').slice(0, 6);
  const catalogShowcaseProducts = products.filter((p) => p.featuredGroup === 'catalog').slice(0, 6);

  const handleBespokeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) errs.phone = 'Please enter a phone or WhatsApp number.';
    if (!details.trim()) errs.details = 'Please share a few details about your piece.';

    setFormErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmittedDemo(true);
    }
  };

  return (
    <main>
      {/* SECTION 03 — HERO SECTION */}
      <section className="w-full pt-5 pb-10 md:pt-6 md:pb-14">
        <div className="flex flex-col">
          {/* Hero Video: balanced outer margins, slightly reduced height on mobile & desktop, poster for instant render */}
          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="relative aspect-[16/9] max-h-[240px] sm:max-h-[320px] md:max-h-[400px] lg:max-h-[440px] w-full overflow-hidden rounded-2xl bg-[#EAE2D6]">
              <video
                src={HERO_VIDEO_URL}
                poster={ASSETS.heroCampaign}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="GrtACarat fine jewellery showcase film"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Copy + compact pill buttons */}
          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 pt-6 md:pt-10 flex flex-col items-start md:items-center md:text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A783F]">
              GrtACarat · Fine Jewellery
            </p>
            <h1 className="mt-3 font-serif text-[34px] sm:text-[42px] lg:text-[54px] font-normal leading-[1.08] tracking-[-0.01em] text-[#2C221E] md:max-w-[22ch]">
              Timeless Diamonds, Quietly Crafted for You
            </h1>
            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#5B4E47] max-w-[54ch]">
              Discover curated engagement rings, fine everyday pieces, and bespoke commissions shaped around natural and lab-grown diamonds at GrtACarat.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('style-finder');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-rgd btn-rgd-primary"
              >
                Find My Jewellery
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenCollection({
                    category: 'all',
                    title: 'All Collections',
                    description: 'Explore our curated collection of rings, pendants, earrings, and bracelets.',
                  })
                }
                className="btn-rgd btn-rgd-secondary"
              >
                Explore Collections
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — SOCIAL PROOF / TRUST STRIP */}
      <section className="w-full bg-[#EAE2D6]/65 border-y border-[#E2D8C9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
          <FiveStarsArtwork />
          <p className="text-[12.5px] sm:text-[13.5px] text-[#2C221E] tracking-[0.02em]">
            A considered experience, from discovery to delivery.
          </p>
        </div>
      </section>

      {/* SECTION 05 — INTERACTIVE ENGAGEMENT RING / STYLE FINDER */}
      <section id="style-finder" className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 md:py-16 scroll-mt-20">
        <div className="text-center max-w-[600px] mx-auto">
          <h2 className="font-serif text-[28px] sm:text-[34px] md:text-[38px] leading-[1.15] text-[#2C221E]">
            Find Your Perfect Engagement Ring
          </h2>
          <div className="mt-5">
            <OriginToggle
              value={styleOrigin}
              onChange={setStyleOrigin}
              ariaLabel="Select diamond origin for engagement rings"
            />
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] uppercase tracking-[0.11em] text-[#9A783F] transition-opacity duration-200">
          Showing {styleOrigin} Diamond Settings
        </p>

        {/* Exact grid: repeat(4) mobile with row 2 centered (3 cards), repeat(7) desktop */}
        <div key={`style-${styleOrigin}`} className="mt-4 md:mt-5 rgd-grid-style-finder rgd-enter">
          {SETTING_STYLES.slice(0, 4).map((setting) => {
            const count = countProductsForGroup(`setting:${setting}`, styleOrigin);
            return (
              <button
                key={setting}
                type="button"
                onClick={() =>
                  onOpenCollection({
                    collectionGroup: `setting:${setting}`,
                    origin: styleOrigin,
                    title: `${styleOrigin} ${setting} Engagement Rings`,
                    description: `Explore ${count} curated ${styleOrigin.toLowerCase()} diamond rings crafted in the ${setting.toLowerCase()} silhouette.`,
                  })
                }
                className={`rgd-grid-child aspect-[5/4] md:aspect-square rounded-xl border flex flex-col items-center justify-center gap-0.5 md:gap-1 p-1.5 md:p-2 transition-all duration-200 active:scale-[0.96] hover:-translate-y-0.5 text-[#2C221E] ${
                  styleOrigin === 'Lab Grown'
                    ? 'bg-[#ECE6DB] border-[#C6A46A]/65 hover:border-[#2C221E] hover:bg-[#E4DCCD]'
                    : 'bg-[#F3EDE2] border-[#E2D8C9] hover:border-[#C6A46A] hover:bg-[#EAE2D6]/70'
                }`}
              >
                <SettingLineIcon setting={setting} className="w-6 h-6 sm:w-8 sm:h-8 transition-transform duration-200" />
                <span className="text-[10px] sm:text-[11.5px] font-medium leading-tight text-center">
                  {setting}
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.06em] uppercase text-[#6E6159] tabular-nums">
                  {count} PC
                </span>
              </button>
            );
          })}

          <div className="col-span-4 flex justify-center gap-2 md:contents">
            {SETTING_STYLES.slice(4).map((setting) => {
              const count = countProductsForGroup(`setting:${setting}`, styleOrigin);
              return (
                <button
                  key={setting}
                  type="button"
                  onClick={() =>
                    onOpenCollection({
                      collectionGroup: `setting:${setting}`,
                      origin: styleOrigin,
                      title: `${styleOrigin} ${setting} Engagement Rings`,
                      description: `Explore ${count} curated ${styleOrigin.toLowerCase()} diamond rings crafted in the ${setting.toLowerCase()} silhouette.`,
                    })
                  }
                  className={`rgd-grid-child w-[calc((100%-24px)/4)] md:w-auto aspect-[5/4] md:aspect-square rounded-xl border flex flex-col items-center justify-center gap-0.5 md:gap-1 p-1.5 md:p-2 transition-all duration-200 active:scale-[0.96] hover:-translate-y-0.5 text-[#2C221E] ${
                    styleOrigin === 'Lab Grown'
                      ? 'bg-[#ECE6DB] border-[#C6A46A]/65 hover:border-[#2C221E] hover:bg-[#E4DCCD]'
                      : 'bg-[#F3EDE2] border-[#E2D8C9] hover:border-[#C6A46A] hover:bg-[#EAE2D6]/70'
                  }`}
                >
                  <SettingLineIcon setting={setting} className="w-6 h-6 sm:w-8 sm:h-8 transition-transform duration-200" />
                  <span className="text-[10px] sm:text-[11.5px] font-medium leading-tight text-center">
                    {setting}
                  </span>
                  <span className="text-[9px] sm:text-[10px] tracking-[0.06em] uppercase text-[#6E6159] tabular-nums">
                    {count} PC
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06 — SHOP BY CATEGORY */}
      <section className="w-full bg-[#EAE2D6]/45 border-y border-[#E5DCCD] py-10 md:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-[28px] sm:text-[34px] md:text-[38px] leading-[1.15] text-[#2C221E]">
            Shop by Category
          </h2>
          <div className="mt-5">
            <OriginToggle
              value={categoryOrigin}
              onChange={setCategoryOrigin}
              ariaLabel="Select diamond origin for categories"
            />
          </div>
          <p className="mt-3 text-center text-[11px] uppercase tracking-[0.11em] text-[#9A783F] transition-opacity duration-200">
            Showing {categoryOrigin} Diamond Categories
          </p>
        </div>

        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 mt-5">
          <div key={`cat-${categoryOrigin}`} className="rgd-grid-category rgd-enter">
            {CATEGORIES.map((cat) => {
              const count = countProductsForGroup(`category:${cat.name}`, categoryOrigin);
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() =>
                    onOpenCollection({
                      collectionGroup: `category:${cat.name}`,
                      origin: categoryOrigin,
                      title: `${categoryOrigin} ${cat.name}`,
                      description: `${cat.description} (${count} curated ${categoryOrigin.toLowerCase()} pieces).`,
                    })
                  }
                  className={`rgd-grid-child group flex flex-col text-left rounded-2xl overflow-hidden border transition-all duration-200 active:scale-[0.98] hover:-translate-y-0.5 ${
                    categoryOrigin === 'Lab Grown'
                      ? 'bg-[#ECE6DB] border-[#C6A46A]/65'
                      : 'bg-[#F3EDE2] border-[#E2D8C9]'
                  }`}
                >
                  <div className="aspect-[5/4] md:aspect-[16/10] w-full overflow-hidden bg-[#EAE2D6]">
                    <ResilientImage
                      src={cat.image}
                      alt={`${cat.name} fine jewellery collection`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </div>
                  <div className="px-2.5 py-2.5 md:p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-[15px] md:text-[22px] font-medium text-[#2C221E] leading-tight md:leading-snug">
                        {cat.name}
                      </h3>
                      <span className="text-[9.5px] md:text-[10px] tracking-[0.07em] uppercase text-[#6E6159] tabular-nums shrink-0">
                        {count} PC
                      </span>
                    </div>
                    <p className="mt-1 md:mt-1 text-[10.5px] md:text-[13px] text-[#5B4E47] leading-tight md:leading-snug line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — DIAMOND SHAPE / CUT SELECTOR */}
      <section id="diamond-shapes" className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 md:py-16 scroll-mt-20">
        <div className="text-center max-w-[600px] mx-auto">
          <h2 className="font-serif text-[28px] sm:text-[34px] md:text-[38px] leading-[1.15] text-[#2C221E]">
            Every Shape Has Its Own Story
          </h2>
          <div className="mt-5">
            <OriginToggle
              value={shapeOrigin}
              onChange={setShapeOrigin}
              ariaLabel="Select diamond origin for shapes"
            />
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] uppercase tracking-[0.11em] text-[#9A783F] transition-opacity duration-200">
          Showing {shapeOrigin} Diamond Shapes
        </p>

        {/* Exact grid: repeat(4) mobile (4 + 4 + 1 centered), repeat(9) desktop */}
        <div key={`shape-${shapeOrigin}`} className="mt-4 md:mt-5 rgd-grid-shapes rgd-enter">
          {DIAMOND_SHAPES.slice(0, 8).map((shape) => {
            const count = countProductsForGroup(`shape:${shape}`, shapeOrigin);
            return (
              <button
                key={shape}
                type="button"
                onClick={() =>
                  onOpenCollection({
                    collectionGroup: `shape:${shape}`,
                    origin: shapeOrigin,
                    title: `${shapeOrigin} ${shape} Cut Diamonds`,
                    description: `Browse ${count} curated ${shapeOrigin.toLowerCase()} pieces highlighting the ${shape.toLowerCase()} diamond cut.`,
                  })
                }
                className={`rgd-grid-child aspect-[5/4] md:aspect-square rounded-xl border flex flex-col items-center justify-center gap-0.5 md:gap-1 p-1 md:p-2 transition-all duration-200 active:scale-[0.96] hover:-translate-y-0.5 text-[#2C221E] ${
                  shapeOrigin === 'Lab Grown'
                    ? 'bg-[#ECE6DB] border-[#C6A46A]/65 hover:border-[#2C221E] hover:bg-[#E4DCCD]'
                    : 'bg-[#F3EDE2] border-[#E2D8C9] hover:border-[#C6A46A] hover:bg-[#EAE2D6]/70'
                }`}
              >
                <DiamondShapeIcon shape={shape} className="w-6 h-6 sm:w-7 sm:h-7" />
                <span className="text-[10px] sm:text-[11px] font-medium leading-tight text-center">
                  {shape}
                </span>
                <span className="text-[9px] tracking-[0.06em] uppercase text-[#6E6159] tabular-nums">
                  {count} PC
                </span>
              </button>
            );
          })}

          <div className="col-span-4 flex justify-center md:contents">
            {DIAMOND_SHAPES.slice(8).map((shape) => {
              const count = countProductsForGroup(`shape:${shape}`, shapeOrigin);
              return (
                <button
                  key={shape}
                  type="button"
                  onClick={() =>
                    onOpenCollection({
                      collectionGroup: `shape:${shape}`,
                      origin: shapeOrigin,
                      title: `${shapeOrigin} ${shape} Cut Diamonds`,
                      description: `Browse ${count} curated ${shapeOrigin.toLowerCase()} pieces highlighting the ${shape.toLowerCase()} diamond cut.`,
                    })
                  }
                  className={`rgd-grid-child w-[calc((100%-24px)/4)] md:w-auto aspect-[5/4] md:aspect-square rounded-xl border flex flex-col items-center justify-center gap-0.5 md:gap-1 p-1 md:p-2 transition-all duration-200 active:scale-[0.96] hover:-translate-y-0.5 text-[#2C221E] ${
                    shapeOrigin === 'Lab Grown'
                      ? 'bg-[#ECE6DB] border-[#C6A46A]/65 hover:border-[#2C221E] hover:bg-[#E4DCCD]'
                      : 'bg-[#F3EDE2] border-[#E2D8C9] hover:border-[#C6A46A] hover:bg-[#EAE2D6]/70'
                  }`}
                >
                  <DiamondShapeIcon shape={shape} className="w-6 h-6 sm:w-7 sm:h-7" />
                  <span className="text-[10px] sm:text-[11px] font-medium leading-tight text-center">
                    {shape}
                  </span>
                  <span className="text-[9px] tracking-[0.06em] uppercase text-[#6E6159] tabular-nums">
                    {count} PC
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 08 — READY-TO-SHIP HIGHLIGHT BANNER */}
      <section className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 pb-12 md:pb-16">
        <div className="rounded-2xl bg-[#2C221E] text-[#F8F5EF] overflow-hidden md:grid md:grid-cols-12 md:items-stretch">
          <div className="md:col-span-7 px-6 py-7 sm:px-9 md:px-10 md:py-8 flex flex-col justify-center gap-5">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#C6A46A]">
                Ready to Ship Selection
              </p>
              <h2 className="mt-2 font-serif text-[26px] sm:text-[30px] lg:text-[36px] leading-[1.12] font-normal text-[#F8F5EF]">
                Beautifully Chosen. Ready to Ship.
              </h2>
              <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-[1.58] text-[#EAE2D6]/90 max-w-[50ch]">
                Explore curated designs prepared for timely dispatch from GrtACarat, complete with insured courier handling on eligible orders.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-5 pt-3.5 border-t border-[#F8F5EF]/15 text-[10.5px] tracking-[0.09em] uppercase text-[#EAE2D6]">
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="text-[#C6A46A]" aria-hidden="true">—</span>
                  Insured Delivery
                </span>
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="text-[#C6A46A]" aria-hidden="true">—</span>
                  Secure Packaging
                </span>
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="text-[#C6A46A]" aria-hidden="true">—</span>
                  Grading Details
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenCollection({
                    availability: 'Ready to Ship',
                    title: 'Ready-to-Ship Selection',
                    description: 'Curated fine jewellery pieces ready for prompt insured dispatch.',
                  })
                }
                className="btn-rgd btn-rgd-ivory"
              >
                Shop Ready to Ship
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          <div className="hidden md:block md:col-span-5 relative bg-[#E4D9C9] overflow-hidden md:h-[340px] lg:h-[380px]">
            <ResilientImage
              src={ASSETS.categoryRing}
              alt="Ready to ship diamond engagement ring"
              className="w-full h-full object-cover object-[50%_46%]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* SECTION 09 — CURATED READY-TO-SHIP SELECTION */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 pb-14 md:pb-20">
        <div className="flex items-end justify-between gap-4 mb-6 md:mb-8">
          <h2 className="font-serif text-[26px] sm:text-[34px] md:text-[38px] leading-[1.12] text-[#2C221E]">
            Curated Ready-to-Ship Selection
          </h2>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                category: 'all',
                title: 'Full Collection',
                description: 'Browse every fine jewellery silhouette in the GrtACarat collection.',
              })
            }
            className="text-[11.5px] font-medium uppercase tracking-[0.09em] text-[#2C221E] underline underline-offset-4 decoration-[#C6A46A] hover:text-[#7F6234] whitespace-nowrap shrink-0 pb-1"
          >
            View All
          </button>
        </div>

        <div className="rgd-grid-products">
          {readyToShipProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
              loading="eager"
            />
          ))}
        </div>
      </section>

      {/* SECTION 10 — BRAND STORY / CRAFTSMANSHIP */}
      <section id="our-story" className="w-full bg-[#EAE2D6]/50 border-y border-[#E5DCCD] scroll-mt-20 py-10 md:py-14">
        <div className="flex flex-col gap-6 md:gap-8">
          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6">
            <StoryCraftVisual />
          </div>

          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[60ch]">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A783F]">
                Our Story
              </p>
              <h2 className="mt-2 font-serif text-[28px] sm:text-[36px] md:text-[42px] leading-[1.12] text-[#2C221E]">
                The Art of Timeless Jewellery
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#5B4E47]">
                GrtACarat approaches fine jewellery with quiet discipline—balancing clean proportions, enduring precious metals, and thoughtful diamond selection. Every silhouette is designed to feel composed on the hand today and meaningful for years to come.
              </p>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#5B4E47]">
                From ready-to-ship essentials to individually tailored commissions, our guidance centers on clarity, comfort, and personal preference.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('boutique-contact');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-rgd bg-[#2C221E] text-[#F8F5EF] border border-[#2C221E] hover:bg-[#382B25] md:bg-transparent md:text-[#2C221E] md:hover:bg-[#EAE2D6]"
              >
                Discover Our Story
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — FULL CATALOG SHOWCASE */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8">
          <h2 className="font-serif text-[28px] sm:text-[34px] md:text-[38px] leading-[1.12] text-[#2C221E]">
            Pieces to Treasure Forever
          </h2>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                category: 'all',
                title: 'Complete Catalog',
                description: 'All twelve curated rings, pendants, earrings, and bracelets in one view.',
              })
            }
            className="btn-rgd bg-[#2C221E] text-[#F8F5EF] border border-[#2C221E] hover:bg-[#382B25] md:bg-transparent md:text-[#2C221E] md:hover:bg-[#EAE2D6]"
          >
            Explore Full Catalog
          </button>
        </div>

        <div className="rgd-grid-products">
          {catalogShowcaseProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      {/* SECTION 12 — LAB-GROWN DIAMOND HIGHLIGHT */}
      <section className="w-full bg-[#EAE2D6]/45 border-y border-[#E5DCCD] py-10 md:py-14">
        <div className="flex flex-col-reverse md:flex-col gap-6 md:gap-8">
          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6">
            <LabGrownFeatureVisual />
          </div>

          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A783F]">
                  Diamond Options
                </p>
                <h2 className="mt-2 font-serif text-[28px] sm:text-[36px] md:text-[42px] leading-[1.12] text-[#2C221E]">
                  Modern Diamond Innovation
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenCollection({
                    origin: 'Lab Grown',
                    title: 'Lab-Grown Diamond Collection',
                    description: 'Discover selected styles available with lab-grown diamonds and compare silhouettes.',
                  })
                }
                className="btn-rgd btn-rgd-primary"
              >
                Discover Lab Grown
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </button>
            </div>

            {/* Mobile: 4 horizontal divider rows; Desktop: 4-column horizontal row */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 divide-[#D8CDBC] md:gap-4 border-t border-b md:border-0 border-[#D8CDBC]">
              {[
                { num: '01', text: 'A modern diamond option.' },
                { num: '02', text: 'Designed for individual preferences.' },
                { num: '03', text: 'Available across selected styles.' },
                { num: '04', text: 'Explore options and compare.' },
              ].map((item) => (
                <div
                  key={item.num}
                  className="py-3.5 md:p-4 md:rounded-xl md:bg-[#F3EDE2] md:border md:border-[#E2D8C9] flex items-baseline gap-3"
                >
                  <span className="text-[11px] font-medium tracking-[0.08em] text-[#9A783F] tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <p className="text-[14px] text-[#2C221E] leading-snug">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — BESPOKE ATELIER */}
      <section id="bespoke-atelier" className="max-w-[1320px] mx-auto px-4 sm:px-6 py-14 md:py-20 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A783F]">
              Bespoke Atelier
            </p>
            <h2 className="mt-2 font-serif text-[28px] sm:text-[36px] md:text-[42px] leading-[1.12] text-[#2C221E]">
              One of a Kind. Made for You.
            </h2>
          </div>
          <button
            type="button"
            onClick={handleToggleEnquiryForm}
            className={`btn-rgd ${showEnquiryForm ? 'btn-rgd-primary' : 'btn-rgd-secondary'}`}
            aria-expanded={showEnquiryForm}
            aria-controls="bespoke-enquiry-form"
          >
            {showEnquiryForm ? 'Hide Enquiry Form' : 'Show Enquiry Form'}
          </button>
        </div>

        {/* Exact grid: 1 col mobile, 2 col desktop */}
        <div className="mt-8 rgd-grid-bespoke">
          {BESPOKE_STEPS.map((s) => (
            <div
              key={s.step}
              className="rgd-grid-child rounded-2xl bg-[#F3EDE2] border border-[#E2D8C9] p-5 sm:p-6"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9A783F]">
                {s.step}
              </p>
              <h3 className="mt-1.5 font-serif text-[22px] sm:text-[24px] text-[#2C221E] leading-snug">
                {s.title}
              </h3>
              <p className="mt-2 text-[13.5px] sm:text-[14px] text-[#5B4E47] leading-relaxed">
                {s.detail}
              </p>
            </div>
          ))}
        </div>

        {showEnquiryForm && (
          <div
            ref={bespokeFormRef}
            id="bespoke-enquiry-form"
            className="mt-8 rounded-2xl bg-[#F3EDE2] border border-[#E2D8C9] p-5 sm:p-8 scroll-mt-24 rgd-enter"
          >
            <h3 className="font-serif text-[24px] sm:text-[28px] text-[#2C221E]">
              Request a Private Consultation
            </h3>
            <p className="mt-1 text-[13px] text-[#6E6159]">
              Demo consultation form — entries are validated locally in your browser and are not transmitted to a live backend.
            </p>

            {submittedDemo ? (
              <div className="mt-6 rounded-xl bg-[#EAE2D6] border border-[#C6A46A]/60 p-5 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-[#2C221E] font-medium text-[14px]">
                  <span className="w-6 h-6 rounded-full bg-[#2C221E] text-[#F8F5EF] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  Demo Submission Recorded Locally
                </div>
                <p className="text-[13.5px] text-[#5B4E47] leading-relaxed">
                  Thank you, {fullName}. Because no backend email service is connected in this storefront preview, your enquiry has not been sent. To reach GrtACarat directly, please call or message us on WhatsApp at {BRAND_PHONE_DISPLAY} or email {BRAND_EMAIL}.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedDemo(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setBudget('');
                      setDetails('');
                    }}
                    className="btn-rgd btn-rgd-secondary"
                  >
                    New Demo Enquiry
                  </button>
                  <a
                    href={BRAND_WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-rgd btn-rgd-whatsapp"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBespokeSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bsp-name" className="block text-[11.5px] uppercase tracking-[0.07em] text-[#2C221E] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="bsp-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formErrors.fullName) setFormErrors((p) => ({ ...p, fullName: '' }));
                      }}
                      placeholder="Your full name"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#D8CDBC] text-[14px] text-[#2C221E] placeholder:text-[#96887D]"
                    />
                    {formErrors.fullName && <p className="mt-1 text-[12px] text-[#8E3228]">{formErrors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="bsp-email" className="block text-[11.5px] uppercase tracking-[0.07em] text-[#2C221E] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="bsp-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formErrors.email) setFormErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="name@example.com"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#D8CDBC] text-[14px] text-[#2C221E] placeholder:text-[#96887D]"
                    />
                    {formErrors.email && <p className="mt-1 text-[12px] text-[#8E3228]">{formErrors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="bsp-phone" className="block text-[11.5px] uppercase tracking-[0.07em] text-[#2C221E] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="bsp-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formErrors.phone) setFormErrors((p) => ({ ...p, phone: '' }));
                      }}
                      placeholder="+1 (305) 606-8804"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#D8CDBC] text-[14px] text-[#2C221E] placeholder:text-[#96887D]"
                    />
                    {formErrors.phone && <p className="mt-1 text-[12px] text-[#8E3228]">{formErrors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="bsp-type" className="block text-[11.5px] uppercase tracking-[0.07em] text-[#2C221E] mb-1.5">
                      Jewellery Type
                    </label>
                    <select
                      id="bsp-type"
                      value={jewelleryType}
                      onChange={(e) => setJewelleryType(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#D8CDBC] text-[14px] text-[#2C221E]"
                    >
                      <option>Engagement Ring</option>
                      <option>Wedding Band</option>
                      <option>Pendant / Necklace</option>
                      <option>Earrings</option>
                      <option>Bracelet</option>
                      <option>Bespoke Redesign</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="bsp-method" className="block text-[11.5px] uppercase tracking-[0.07em] text-[#2C221E] mb-1.5">
                      Preferred Contact Method
                    </label>
                    <select
                      id="bsp-method"
                      value={contactMethod}
                      onChange={(e) => setContactMethod(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#D8CDBC] text-[14px] text-[#2C221E]"
                    >
                      <option>WhatsApp</option>
                      <option>Phone Call</option>
                      <option>In-Boutique Appointment</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="bsp-budget" className="block text-[11.5px] uppercase tracking-[0.07em] text-[#2C221E] mb-1.5">
                      Budget Range (Optional)
                    </label>
                    <input
                      id="bsp-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. AED 15,000 – AED 30,000"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#D8CDBC] text-[14px] text-[#2C221E] placeholder:text-[#96887D]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bsp-details" className="block text-[11.5px] uppercase tracking-[0.07em] text-[#2C221E] mb-1.5">
                    Project Details *
                  </label>
                  <textarea
                    id="bsp-details"
                    rows={4}
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      if (formErrors.details) setFormErrors((p) => ({ ...p, details: '' }));
                    }}
                    placeholder="Preferred diamond shape, metal tone, occasion, or timeline..."
                    className="w-full p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D8CDBC] text-[14px] text-[#2C221E] placeholder:text-[#96887D] resize-y"
                  />
                  {formErrors.details && <p className="mt-1 text-[12px] text-[#8E3228]">{formErrors.details}</p>}
                </div>

                {/* Exception permitted by spec: full-width button ONLY here, compact 44px-48px height */}
                <button type="submit" className="btn-rgd btn-rgd-primary btn-rgd-full">
                  Start Your Bespoke Journey
                </button>
              </form>
            )}
          </div>
        )}
      </section>

      {/* SECTION 14 — BOUTIQUE LOCATION & CONTACT */}
      <section id="boutique-contact" className="w-full bg-[#EAE2D6]/50 border-y border-[#E5DCCD] scroll-mt-20 py-10 md:py-14">
        <div className="flex flex-col gap-6 md:gap-8">
          {/* Boutique image with balanced desktop horizontal margins and compact height */}
          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="aspect-[4/3] md:aspect-[16/9] md:max-h-[460px] lg:max-h-[500px] w-full overflow-hidden rounded-2xl bg-[#EAE2D6]">
              <ResilientImage
                src={ASSETS.boutiqueInterior}
                alt="GrtACarat luxury fine jewellery salon"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="max-w-[760px]">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A783F]">
                Visit Our Boutique
              </p>
              <h2 className="mt-2 font-serif text-[28px] sm:text-[36px] md:text-[42px] leading-[1.12] text-[#2C221E]">
                GrtACarat
              </h2>

              <div className="mt-6 space-y-4 text-[14.5px] text-[#2C221E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9A783F] mt-1 shrink-0" strokeWidth={1.7} />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.08em] text-[#6E6159]">Address</p>
                    <p className="mt-0.5 leading-snug text-[#2C221E]">
                      {BRAND_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9A783F] mt-1 shrink-0" strokeWidth={1.7} />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.08em] text-[#6E6159]">Phone / WhatsApp</p>
                    <a
                      href={BRAND_PHONE_TEL}
                      className="mt-0.5 inline-block tabular-nums hover:text-[#9A783F] transition-colors"
                    >
                      {BRAND_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9A783F] mt-1 shrink-0" strokeWidth={1.7} />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.08em] text-[#6E6159]">Email</p>
                    <a
                      href={BRAND_EMAIL_MAILTO}
                      className="mt-0.5 inline-block hover:text-[#9A783F] transition-colors break-all"
                    >
                      {BRAND_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="w-4 h-4 text-[#9A783F] mt-1 shrink-0" strokeWidth={1.7} />
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[#6E6159]">Social</p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                        <a
                          href={BRAND_INSTAGRAM_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-[#9A783F] transition-colors underline underline-offset-4 decoration-[#C6A46A]"
                        >
                          Instagram (@getacarat)
                        </a>
                        <a
                          href={BRAND_FACEBOOK_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-[#9A783F] transition-colors underline underline-offset-4 decoration-[#C6A46A]"
                        >
                          Facebook
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href={BRAND_PHONE_TEL} className="btn-rgd btn-rgd-primary">
                  Call Now
                </a>
                <a href={BRAND_EMAIL_MAILTO} className="btn-rgd btn-rgd-secondary">
                  Email Us
                </a>
                <a
                  href={BRAND_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-rgd btn-rgd-whatsapp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15 — EDITORIAL JOURNAL / BLOG */}
      <section id="journal" className="max-w-[1320px] mx-auto px-4 sm:px-6 py-14 md:py-20 scroll-mt-20">
        <div className="mb-6 md:mb-8">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A783F]">
            Atelier Journal
          </p>
          <h2 className="mt-1.5 font-serif text-[28px] sm:text-[34px] md:text-[38px] leading-[1.12] text-[#2C221E]">
            Stories, Knowledge &amp; Inspiration
          </h2>
        </div>

        <div className="rgd-grid-articles">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              className="rgd-grid-child group flex flex-col h-full rounded-2xl overflow-hidden bg-[#F3EDE2] border border-[#E2D8C9]"
            >
              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                className="block w-full aspect-[2/1] md:aspect-[16/10] overflow-hidden bg-[#EAE2D6]"
                aria-label={`Read article: ${article.title}`}
              >
                <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ArticleVisual visualId={article.visualId} imageUrl={article.imageUrl} alt={article.title} />
                </div>
              </button>

              <div className="flex flex-col flex-1 justify-start md:justify-between px-2.5 py-2 md:p-4 gap-1.5 md:gap-3">
                <div className="min-w-0">
                  <p className="text-[9px] sm:text-[11px] text-[#6E6159] tracking-[0.03em] sm:tracking-[0.04em] leading-tight truncate">
                    <span>{article.label}</span>
                    <span className="mx-1" aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="mt-0.5 md:mt-1.5 text-left w-full"
                  >
                    <h3 className="font-serif text-[14px] sm:text-[20px] leading-tight md:leading-snug text-[#2C221E] group-hover:text-[#7F6234] transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                  </button>
                  <p className="mt-1 md:mt-1.5 text-[10.5px] sm:text-[13px] leading-snug md:leading-relaxed text-[#5B4E47] line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-auto pt-1 md:pt-0">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="inline-flex items-center gap-1 text-[10px] sm:text-[11.5px] font-medium uppercase tracking-[0.07em] sm:tracking-[0.08em] text-[#2C221E] hover:text-[#7F6234]"
                  >
                    Read More
                    <ArrowRight className="w-3 h-3" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
