import { useCallback, useEffect, useState } from 'react';
import { CollectionPage } from './components/CollectionPage';
import { FloatingTools } from './components/FloatingTools';
import { Footer } from './components/Footer';
import { HeaderAndDrawer } from './components/HeaderAndDrawer';
import { HomeSections } from './components/HomeSections';
import {
  ArticleModal,
  CartDrawer,
  LegalPolicyModal,
  QuickViewModal,
  WishlistPage,
} from './components/OverlaysAndDrawers';
import { ProductDetailPage } from './components/ProductDetailPage';
import { INITIAL_FILTERS, LOCALE_OPTIONS, PRODUCTS } from './data/catalog';
import type {
  Article,
  CartItem,
  Category,
  DiamondOrigin,
  DiamondShape,
  FilterState,
  LegalPolicyKey,
  LocaleCode,
  MetalOption,
  RouteView,
  SettingStyle,
} from './types';

const STORAGE_CART_KEY = 'rgd_cart_v1';
const STORAGE_WISHLIST_KEY = 'rgd_wishlist_v1';
const STORAGE_LOCALE_KEY = 'rgd_locale_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteView>({ page: 'home' });
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_WISHLIST_KEY, [])
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStoredJson<CartItem[]>(STORAGE_CART_KEY, [])
  );
  const [localeCode, setLocaleCode] = useState<LocaleCode>(() =>
    readStoredJson<LocaleCode>(STORAGE_LOCALE_KEY, 'en-AED')
  );

  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [openCheckoutDirectly, setOpenCheckoutDirectly] = useState(false);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [activePolicy, setActivePolicy] = useState<LegalPolicyKey | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const currentLocale = LOCALE_OPTIONS.find((l) => l.code === localeCode) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LOCALE_KEY, JSON.stringify(localeCode));
    } catch {
      // Ignore storage quota errors
    }
    document.documentElement.dir = currentLocale.dir;
    document.documentElement.lang = currentLocale.language;
  }, [localeCode, currentLocale]);

  useEffect(() => {
    const onPopState = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/product/')) {
        const id = hash.replace('#/product/', '');
        if (PRODUCTS.some((p) => p.id === id)) {
          setRoute({ page: 'product', productId: id });
          return;
        }
      }
      if (hash === '#/wishlist') {
        setRoute({ page: 'wishlist' });
        return;
      }
      if (hash === '#/collection') {
        setRoute({ page: 'collection' });
        return;
      }
      setRoute({ page: 'home' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pushRoute = (next: RouteView, hash: string) => {
    setRoute(next);
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    scrollToTop();
  };

  const handleNavigateHome = () => {
    pushRoute({ page: 'home' }, '#/');
  };

  const handleOpenCollection = (opts?: {
    category?: Category | 'all';
    origin?: DiamondOrigin | 'all';
    setting?: SettingStyle | 'all';
    shape?: DiamondShape | 'all';
    availability?: 'Ready to Ship' | 'all';
    collectionGroup?: string;
    title?: string;
    description?: string;
    searchQuery?: string;
  }) => {
    setFilters({
      ...INITIAL_FILTERS,
      category: opts?.category ?? 'all',
      origin: opts?.origin ?? 'all',
      setting: opts?.setting ?? 'all',
      shape: opts?.shape ?? 'all',
      availability: opts?.availability ?? 'all',
      collectionGroup: opts?.collectionGroup,
      searchQuery: opts?.searchQuery ?? '',
    });
    pushRoute(
      { page: 'collection', title: opts?.title, description: opts?.description },
      '#/collection'
    );
  };

  const handleOpenSection = (sectionId: string) => {
    if (route.page !== 'home') {
      setRoute({ page: 'home' });
      window.history.pushState(null, '', '#/');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenProduct = useCallback((productId: string) => {
    setRoute({ page: 'product', productId });
    const hash = `#/product/${productId}`;
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleQuickView = useCallback((id: string) => {
    setQuickViewId(id);
  }, []);

  const handleOpenWishlist = () => {
    pushRoute({ page: 'wishlist' }, '#/wishlist');
  };

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist.' : 'Saved to your wishlist.');
      return next;
    });
  }, [showToast]);

  const handleAddToCart = (productId: string, metal: MetalOption, quantity: number, size?: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.productId === productId && i.metal === metal && i.size === size
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = { ...next[existingIdx], quantity: Math.min(10, next[existingIdx].quantity + quantity) };
        return next;
      }
      return [...prev, { productId, metal, size, quantity }];
    });
    if (product) {
      showToast(`Added ${product.name} to your bag.`);
    }
  };

  const handleBuyNow = (productId: string, metal: MetalOption, quantity: number, size?: string) => {
    handleAddToCart(productId, metal, quantity, size);
    setOpenCheckoutDirectly(true);
    setCartOpen(true);
  };

  const handleUpdateQty = (idx: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const quickViewProduct = quickViewId ? PRODUCTS.find((p) => p.id === quickViewId) ?? null : null;
  const activeProduct =
    route.page === 'product' ? PRODUCTS.find((p) => p.id === route.productId) ?? PRODUCTS[0] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#2C221E] overflow-x-clip">
      <HeaderAndDrawer
        language={currentLocale.language}
        wishlistCount={wishlistIds.length}
        cartCount={cartCount}
        products={PRODUCTS}
        onNavigateHome={handleNavigateHome}
        onOpenCollection={handleOpenCollection}
        onOpenSection={handleOpenSection}
        onOpenWishlist={handleOpenWishlist}
        onOpenCart={() => {
          setOpenCheckoutDirectly(false);
          setCartOpen(true);
        }}
        onOpenProduct={handleOpenProduct}
        onSearchSubmit={(query) =>
          handleOpenCollection({
            searchQuery: query,
            title: query ? `Search Results for “${query}”` : 'All Collections',
            description: 'Showing pieces matching your search across our fine jewellery catalog.',
          })
        }
      />

      <div className="flex-1">
        {route.page === 'home' && (
          <HomeSections
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={handleOpenProduct}
            onQuickView={handleQuickView}
            onOpenCollection={handleOpenCollection}
            onOpenArticle={(article) => setActiveArticle(article)}
          />
        )}

        {route.page === 'collection' && (
          <CollectionPage
            title={route.title}
            description={route.description}
            products={PRODUCTS}
            filters={filters}
            wishlistIds={wishlistIds}
            onChangeFilters={setFilters}
            onNavigateHome={handleNavigateHome}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={handleOpenProduct}
            onQuickView={handleQuickView}
          />
        )}

        {route.page === 'product' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={PRODUCTS}
            wishlistIds={wishlistIds}
            isWishlisted={wishlistIds.includes(activeProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onNavigateHome={handleNavigateHome}
            onOpenCollection={() =>
              handleOpenCollection({
                category: activeProduct.category,
                title: activeProduct.category,
              })
            }
            onOpenProduct={handleOpenProduct}
            onQuickView={handleQuickView}
          />
        )}

        {route.page === 'wishlist' && (
          <WishlistPage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onNavigateHome={handleNavigateHome}
            onOpenCollection={() => handleOpenCollection({ category: 'all', title: 'All Collections' })}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
          />
        )}
      </div>

      <Footer
        onOpenCollection={handleOpenCollection}
        onOpenSection={handleOpenSection}
        onOpenWishlist={handleOpenWishlist}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
      />

      <FloatingTools
        localeCode={localeCode}
        onSelectLocale={setLocaleCode}
        onQuickNavigate={(target) => {
          if (target === 'ready-to-ship') {
            handleOpenCollection({ availability: 'Ready to Ship', title: 'Ready-to-Ship Selection' });
          } else if (target === 'rings') {
            handleOpenCollection({ category: 'Rings', title: 'Engagement Rings' });
          } else if (target === 'lab-grown') {
            handleOpenCollection({ origin: 'Lab Grown', title: 'Lab-Grown Diamond Collection' });
          } else {
            handleOpenSection('bespoke-atelier');
          }
        }}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewId(null)}
        onToggleWishlist={handleToggleWishlist}
        onViewDetails={handleOpenProduct}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        initialCheckout={openCheckoutDirectly}
        cart={cart}
        products={PRODUCTS}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />
      <LegalPolicyModal policyKey={activePolicy} onClose={() => setActivePolicy(null)} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#2C221E] text-[#F8F5EF] text-[12px] tracking-[0.04em] shadow-lg whitespace-nowrap rgd-enter"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
