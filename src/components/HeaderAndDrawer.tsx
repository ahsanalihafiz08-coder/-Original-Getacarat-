import { useEffect, useState } from 'react';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import {
  BRAND_EMAIL_MAILTO,
  BRAND_FACEBOOK_URL,
  BRAND_INSTAGRAM_URL,
  BRAND_NAME,
  BRAND_PHONE_DISPLAY,
  BRAND_WHATSAPP_URL,
  DIAMOND_SHAPES,
  formatAed,
  SETTING_STYLES,
} from '../data/catalog';
import type { Category, DiamondOrigin, DiamondShape, Product, SettingStyle } from '../types';
import {
  EmailColorIcon,
  FacebookColorIcon,
  InstagramColorIcon,
  WhatsAppColorIcon,
} from './DiamondIcons';
import { ProductVisual } from './JewelleryArtwork';

interface HeaderAndDrawerProps {
  language: 'en' | 'ar';
  wishlistCount: number;
  cartCount: number;
  products: Product[];
  onNavigateHome: () => void;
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
  onOpenSection: (sectionId: string) => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenProduct: (productId: string) => void;
  onSearchSubmit: (query: string) => void;
}

const NAV_COPY = {
  en: {
    home: 'Home',
    engagementRings: 'Engagement Rings',
    jewellery: 'Jewellery',
    diamonds: 'Diamonds',
    collections: 'Collections',
    bespoke: 'Bespoke',
    ourStory: 'Our Story',
    journal: 'Journal',
    visit: 'Visit Our Boutique',
    searchPlaceholder: 'Search rings, diamonds, emerald, pear, lab grown...',
  },
  ar: {
    home: 'الرئيسية',
    engagementRings: 'خواتم الخطوبة',
    jewellery: 'المجوهرات',
    diamonds: 'الألماس',
    collections: 'المجموعات',
    bespoke: 'تفصيل خاص',
    ourStory: 'قصتنا',
    journal: 'المجلة',
    visit: 'زر بوتيكنا',
    searchPlaceholder: 'ابحث عن الخواتم، الألماس، الأشكال...',
  },
};

export function HeaderAndDrawer({
  language,
  wishlistCount,
  cartCount,
  products,
  onNavigateHome,
  onOpenCollection,
  onOpenSection,
  onOpenWishlist,
  onOpenCart,
  onOpenProduct,
  onSearchSubmit,
}: HeaderAndDrawerProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [expandedGroup, setExpandedGroup] = useState<string | null>('rings');
  const t = NAV_COPY[language];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setDesktopMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (drawerOpen || desktopMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, desktopMenuOpen]);

  const searchMatches = searchText.trim()
    ? products
        .filter((p) => {
          const hay = `${p.name} ${p.category} ${p.origin} ${p.shape} ${p.setting ?? ''} ${p.shortDescription}`.toLowerCase();
          return hay.includes(searchText.trim().toLowerCase());
        })
        .slice(0, 5)
    : products.slice(0, 4);

  const toggleGroup = (key: string) => {
    setExpandedGroup((prev) => (prev === key ? null : key));
  };

  return (
    <>
      {/* STICKY HEADER / NAVBAR (no top brown announcement bar on mobile or desktop) */}
      <header className="sticky top-0 z-40 w-full bg-[#F8F5EF] border-b border-[#E5DCCD]">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-2">
          {/* LEFT: Mobile Hamburger + Left-Aligned Brand Logo */}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden w-10 h-10 -ms-1 flex items-center justify-center rounded-full text-[#2C221E] hover:bg-[#EAE2D6] transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => {
                setDesktopMenuOpen(false);
                onNavigateHome();
              }}
              className="font-serif text-[22px] sm:text-[23px] md:text-[25px] font-medium tracking-[0.02em] text-[#2C221E] whitespace-nowrap shrink-0 text-left leading-none"
              aria-label={`${BRAND_NAME} home`}
            >
              GrtA<span className="text-[#C6A46A]">Carat</span>
            </button>
          </div>

          {/* RIGHT: Search, Wishlist, Shopping Bag, + Desktop Far-Right Menu Icon */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setDesktopMenuOpen(false);
                setSearchOpen((v) => !v);
              }}
              aria-label="Search jewellery"
              aria-expanded={searchOpen}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#2C221E] hover:bg-[#EAE2D6] transition-colors"
            >
              {searchOpen ? <X className="w-[18px] h-[18px]" strokeWidth={1.6} /> : <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />}
            </button>

            <button
              type="button"
              onClick={() => {
                setDesktopMenuOpen(false);
                onOpenWishlist();
              }}
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#2C221E] hover:bg-[#EAE2D6] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#2C221E] text-[#F8F5EF] text-[10px] font-medium flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setDesktopMenuOpen(false);
                onOpenCart();
              }}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#2C221E] hover:bg-[#EAE2D6] transition-colors"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C6A46A] text-[#2C221E] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            {/* DESKTOP ONLY: Three-lines menu icon at far right after search/bag icons */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setDesktopMenuOpen((v) => !v);
              }}
              aria-label={desktopMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={desktopMenuOpen}
              className="hidden md:flex w-10 h-10 ms-1 items-center justify-center text-[#2C221E] hover:text-[#9A783F] transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Slide-down Live Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E5DCCD] bg-[#F8F5EF] shadow-sm rgd-enter">
            <div className="max-w-[920px] mx-auto px-4 py-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSearchSubmit(searchText.trim());
                  setSearchOpen(false);
                }}
                className="flex items-center gap-2 border border-[#DED4C5] bg-[#F3EDE2] rounded-full px-4 h-11"
              >
                <Search className="w-4 h-4 text-[#6E6159] shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full bg-transparent text-[13.5px] text-[#2C221E] placeholder:text-[#8A7C72] focus:outline-none"
                />
                {searchText && (
                  <button
                    type="button"
                    onClick={() => setSearchText('')}
                    aria-label="Clear search"
                    className="p-1 text-[#6E6159] hover:text-[#2C221E]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </form>

              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-[0.08em] text-[#6E6159] mb-2.5">
                  {searchText.trim() ? `Matches (${searchMatches.length})` : 'Popular Creations'}
                </p>
                {searchMatches.length === 0 ? (
                  <p className="text-[13px] text-[#6E6159] py-2">
                    No matching pieces found. Try searching for Emerald, Oval, Pendant, or Lab Grown.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {searchMatches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onOpenProduct(item.id);
                          setSearchOpen(false);
                        }}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#EAE2D6] text-left transition-colors"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-[#EAE2D6]">
                          <ProductVisual variant={item.artwork} imageUrl={item.imageUrl} alt={item.name} metal={item.availableMetals[0]} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-[15px] text-[#2C221E] truncate">{item.name}</p>
                          <p className="text-[11.5px] text-[#6E6159] tabular-nums">
                            {item.origin} · {formatAed(item.priceAed)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                {searchText.trim() && searchMatches.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-[#E5DCCD]">
                    <button
                      type="button"
                      onClick={() => {
                        onSearchSubmit(searchText.trim());
                        setSearchOpen(false);
                      }}
                      className="text-[11.5px] uppercase tracking-[0.08em] font-medium text-[#2C221E] underline underline-offset-4 decoration-[#C6A46A]"
                    >
                      View all results for “{searchText.trim()}”
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* UNIFIED NAVIGATION DRAWER (Mobile left slide-out & Desktop right slide-out with identical structure and contact links) */}
      {(drawerOpen || desktopMenuOpen) && (
        <div
          className={`fixed inset-0 z-50 flex ${desktopMenuOpen ? 'justify-end' : 'justify-start'}`}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#2C221E]/45"
            onClick={() => {
              setDrawerOpen(false);
              setDesktopMenuOpen(false);
            }}
          />
          <aside
            className={`relative z-10 w-[86vw] max-w-[340px] h-full bg-[#F8F5EF] border-[#DED4C5] flex flex-col ${
              desktopMenuOpen ? 'border-l rgd-drawer-right' : 'border-r rgd-drawer-left'
            }`}
          >
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#E5DCCD]">
              <span className="font-serif text-[22px] text-[#2C221E]">
                GrtA<span className="text-[#C6A46A]">Carat</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                }}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] text-[#2C221E]"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <button
                type="button"
                onClick={() => {
                  onNavigateHome();
                  setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                }}
                className="w-full py-3 text-left text-[13px] uppercase tracking-[0.08em] border-b border-[#E5DCCD] text-[#2C221E]"
              >
                {t.home}
              </button>

              {/* Expandable Engagement Rings */}
              <div className="border-b border-[#E5DCCD]">
                <button
                  type="button"
                  onClick={() => toggleGroup('rings')}
                  aria-expanded={expandedGroup === 'rings'}
                  className="w-full py-3 flex items-center justify-between text-[13px] uppercase tracking-[0.08em] text-[#2C221E]"
                >
                  <span>{t.engagementRings}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${expandedGroup === 'rings' ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedGroup === 'rings' && (
                  <div className="pb-3 ps-3 flex flex-col gap-1">
                    {SETTING_STYLES.map((style) => (
                      <button
                        key={style}
                        type="button"
                        onClick={() => {
                          onOpenCollection({ collectionGroup: `setting:${style}`, title: `${style} Rings` });
                          setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                        }}
                        className="py-1.5 text-left text-[13.5px] text-[#5B4E47] hover:text-[#2C221E]"
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Expandable Fine Jewellery */}
              <div className="border-b border-[#E5DCCD]">
                <button
                  type="button"
                  onClick={() => toggleGroup('jewellery')}
                  aria-expanded={expandedGroup === 'jewellery'}
                  className="w-full py-3 flex items-center justify-between text-[13px] uppercase tracking-[0.08em] text-[#2C221E]"
                >
                  <span>{t.jewellery}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${expandedGroup === 'jewellery' ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedGroup === 'jewellery' && (
                  <div className="pb-3 ps-3 flex flex-col gap-1">
                    {(['Rings', 'Pendants', 'Earrings', 'Bracelets'] as Category[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          onOpenCollection({ collectionGroup: `category:${cat}`, title: cat });
                          setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                        }}
                        className="py-1.5 text-left text-[13.5px] text-[#5B4E47] hover:text-[#2C221E]"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Expandable Diamonds by Shape */}
              <div className="border-b border-[#E5DCCD]">
                <button
                  type="button"
                  onClick={() => toggleGroup('diamonds')}
                  aria-expanded={expandedGroup === 'diamonds'}
                  className="w-full py-3 flex items-center justify-between text-[13px] uppercase tracking-[0.08em] text-[#2C221E]"
                >
                  <span>{t.diamonds}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${expandedGroup === 'diamonds' ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedGroup === 'diamonds' && (
                  <div className="pb-3 ps-3 grid grid-cols-2 gap-1">
                    {DIAMOND_SHAPES.map((shape) => (
                      <button
                        key={shape}
                        type="button"
                        onClick={() => {
                          onOpenCollection({ collectionGroup: `shape:${shape}`, title: `${shape} Cut Diamonds` });
                          setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                        }}
                        className="py-1.5 text-left text-[13px] text-[#5B4E47] hover:text-[#2C221E]"
                      >
                        {shape}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onOpenCollection({
                    availability: 'Ready to Ship',
                    title: 'Ready-to-Ship Selection',
                  });
                  setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                }}
                className="w-full py-3 text-left text-[13px] uppercase tracking-[0.08em] border-b border-[#E5DCCD] text-[#2C221E]"
              >
                {t.collections}
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenSection('bespoke-atelier');
                  setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                }}
                className="w-full py-3 text-left text-[13px] uppercase tracking-[0.08em] border-b border-[#E5DCCD] text-[#2C221E]"
              >
                {t.bespoke}
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenSection('our-story');
                  setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                }}
                className="w-full py-3 text-left text-[13px] uppercase tracking-[0.08em] border-b border-[#E5DCCD] text-[#2C221E]"
              >
                {t.ourStory}
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenSection('journal');
                  setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                }}
                className="w-full py-3 text-left text-[13px] uppercase tracking-[0.08em] border-b border-[#E5DCCD] text-[#2C221E]"
              >
                {t.journal}
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenSection('boutique-contact');
                  setDrawerOpen(false);
                  setDesktopMenuOpen(false);
                }}
                className="w-full py-3 text-left text-[13px] uppercase tracking-[0.08em] border-b border-[#E5DCCD] text-[#2C221E]"
              >
                {t.visit}
              </button>
            </div>

            {/* Original-color Social & Contact Icons */}
            <div className="px-5 py-5 border-t border-[#E5DCCD] bg-[#F3EDE2]/70">
              <p className="text-[10.5px] uppercase tracking-[0.1em] text-[#6E6159] mb-3">
                Connect With Us
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={BRAND_INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GrtACarat on Instagram"
                  title="Instagram"
                  className="inline-flex items-center justify-center rounded-lg hover:opacity-90 active:scale-95 transition-transform"
                >
                  <InstagramColorIcon className="w-8 h-8" />
                </a>
                <a
                  href={BRAND_FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GrtACarat on Facebook"
                  title="Facebook"
                  className="inline-flex items-center justify-center rounded-lg hover:opacity-90 active:scale-95 transition-transform"
                >
                  <FacebookColorIcon className="w-8 h-8" />
                </a>
                <a
                  href={BRAND_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`WhatsApp ${BRAND_PHONE_DISPLAY}`}
                  title={`WhatsApp (${BRAND_PHONE_DISPLAY})`}
                  className="inline-flex items-center justify-center rounded-lg hover:opacity-90 active:scale-95 transition-transform"
                >
                  <WhatsAppColorIcon className="w-8 h-8" />
                </a>
                <a
                  href={BRAND_EMAIL_MAILTO}
                  aria-label="Email GrtACarat"
                  title="Email"
                  className="inline-flex items-center justify-center rounded-lg hover:opacity-90 active:scale-95 transition-transform"
                >
                  <EmailColorIcon className="w-8 h-8" />
                </a>
              </div>
              <p className="mt-2.5 text-[11.5px] text-[#5B4E47] tabular-nums">
                WhatsApp: {BRAND_PHONE_DISPLAY}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
