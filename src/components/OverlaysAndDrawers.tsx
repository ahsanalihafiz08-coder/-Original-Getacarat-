import { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  BRAND_PHONE_DISPLAY,
  BRAND_WHATSAPP_URL,
  formatAed,
  LEGAL_POLICIES,
} from '../data/catalog';
import type { Article, CartItem, LegalPolicyKey, MetalOption, Product } from '../types';
import { WhatsAppIcon } from './DiamondIcons';
import { ArticleVisual, ProductVisual } from './JewelleryArtwork';

/* ---------------- QUICK VIEW MODAL ---------------- */
export function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onViewDetails,
  onAddToCart,
}: {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onViewDetails: (productId: string) => void;
  onAddToCart: (productId: string, metal: MetalOption, quantity: number, size?: string) => void;
}) {
  const [metal, setMetal] = useState<MetalOption>('18K Yellow Gold');

  useEffect(() => {
    if (product) setMetal(product.availableMetals[0]);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`Quick view ${product.name}`}>
      <div className="fixed inset-0 bg-[#2C221E]/55" onClick={onClose} />
      <div className="relative z-10 w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F8F5EF] border border-[#DED4C5] rgd-enter">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#F8F5EF]/95 border border-[#DED4C5] flex items-center justify-center text-[#2C221E] hover:bg-[#EAE2D6]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="aspect-square bg-[#EAE2D6]">
            <ProductVisual variant={product.artwork} alt={product.name} metal={metal} imageUrl={product.imageUrl} loading="eager" />
          </div>

          <div className="p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.1em] text-[#9A783F]">
                {product.origin} · {product.shape} · {product.caratLabel}
              </p>
              <h2 className="mt-1.5 font-serif text-[26px] leading-tight text-[#2C221E]">
                {product.name}
              </h2>
              <p className="mt-2 text-[18px] font-medium text-[#2C221E] tabular-nums">
                {formatAed(product.priceAed)}
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#5B4E47]">
                {product.shortDescription}
              </p>

              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-[0.08em] text-[#6E6159] mb-2">
                  Metal: <span className="text-[#2C221E] font-medium">{metal}</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.availableMetals.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMetal(m)}
                      className={`px-3 h-8 rounded-full text-[11.5px] border transition-colors ${
                        metal === m
                          ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                          : 'bg-[#F3EDE2] text-[#2C221E] border-[#DED4C5] hover:border-[#C6A46A]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#E2D8C9]">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product.id, metal, 1, product.availableSizes?.[0]);
                  onClose();
                }}
                className="btn-rgd btn-rgd-primary"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewDetails(product.id);
                }}
                className="btn-rgd btn-rgd-secondary"
              >
                View Details
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className="w-11 h-11 rounded-full border border-[#DED4C5] bg-[#F3EDE2] flex items-center justify-center text-[#2C221E] hover:border-[#2C221E]"
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? '#2C221E' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- CART DRAWER & DEMO CHECKOUT ---------------- */
export function CartDrawer({
  isOpen,
  initialCheckout,
  cart,
  products,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: {
  isOpen: boolean;
  initialCheckout: boolean;
  cart: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQty: (idx: number, delta: number) => void;
  onRemoveItem: (idx: number) => void;
  onClearCart: () => void;
}) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(initialCheckout && cart.length > 0 ? 'checkout' : 'cart');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialCheckout, cart.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => {
    const p = products.find((x) => x.id === item.productId);
    return sum + (p ? p.priceAed * item.quantity : 0);
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="fixed inset-0 bg-[#2C221E]/45" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-[420px] h-full bg-[#F8F5EF] border-l border-[#DED4C5] flex flex-col rgd-drawer-right">
        <div className="flex items-center justify-between px-5 h-14 border-b border-[#E2D8C9]">
          <h2 className="font-serif text-[22px] text-[#2C221E]">
            {step === 'cart' ? `Shopping Bag (${cart.reduce((s, i) => s + i.quantity, 0)})` : step === 'checkout' ? 'Demo Checkout' : 'Preview Recorded'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] text-[#2C221E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-serif text-[24px] text-[#2C221E]">Your Bag is Empty</p>
                  <p className="mt-2 text-[13.5px] text-[#5B4E47]">
                    Explore our curated fine jewellery collection to add your chosen pieces.
                  </p>
                  <div className="mt-6">
                    <button type="button" onClick={onClose} className="btn-rgd btn-rgd-primary">
                      Continue Browsing
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, idx) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div key={`${item.productId}-${item.metal}-${item.size ?? 'na'}`} className="flex gap-3 pb-4 border-b border-[#E2D8C9]">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#EAE2D6] shrink-0">
                          <ProductVisual variant={product.artwork} alt={product.name} metal={item.metal} imageUrl={product.imageUrl} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-[17px] leading-snug text-[#2C221E]">
                              {product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(idx)}
                              aria-label={`Remove ${product.name}`}
                              className="p-1 text-[#6E6159] hover:text-[#2C221E]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11.5px] text-[#6E6159] mt-0.5">
                            {item.metal}{item.size ? ` · Size ${item.size}` : ''}
                          </p>
                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center h-8 rounded-full border border-[#D8CDBC] bg-[#F3EDE2]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(idx, -1)}
                                aria-label="Decrease quantity"
                                className="w-7 h-full flex items-center justify-center"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-[12px] tabular-nums">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(idx, 1)}
                                aria-label="Increase quantity"
                                className="w-7 h-full flex items-center justify-center"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-[13px] font-medium text-[#2C221E] tabular-nums">
                              {formatAed(product.priceAed * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#EAE2D6] border border-[#C6A46A]/60 p-4 text-[12.5px] leading-relaxed text-[#2C221E]">
                <strong>Demo Checkout Mode:</strong> No live payment gateway is connected to this storefront preview. No payment card information is collected and no payment will be processed.
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="chk-name" className="block text-[11px] uppercase tracking-[0.08em] text-[#6E6159] mb-1">
                    Contact Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F3EDE2] border border-[#D8CDBC] text-[13.5px]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-phone" className="block text-[11px] uppercase tracking-[0.08em] text-[#6E6159] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    placeholder="+1 (305) 606-8804"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F3EDE2] border border-[#D8CDBC] text-[13.5px]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2D8C9] space-y-2 text-[13px]">
                <p className="text-[11px] uppercase tracking-[0.08em] text-[#6E6159]">Order Preview</p>
                {cart.map((item, idx) => {
                  const p = products.find((x) => x.id === item.productId);
                  if (!p) return null;
                  return (
                    <div key={`${item.productId}-${idx}`} className="flex justify-between gap-2 text-[#2C221E]">
                      <span className="truncate">{item.quantity} × {p.name}</span>
                      <span className="tabular-nums shrink-0">{formatAed(p.priceAed * item.quantity)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 'done' && (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#2C221E] text-[#F8F5EF] mx-auto flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-[26px] text-[#2C221E]">Demo Request Previewed</h3>
              <p className="text-[13.5px] leading-relaxed text-[#5B4E47]">
                Thank you{custName ? `, ${custName}` : ''}. No order was placed and no payment was processed. To confirm stock and proceed directly with GrtACarat, please reach us at {BRAND_PHONE_DISPLAY}.
              </p>
              <div className="pt-2 flex flex-col items-center gap-2.5">
                <a href={BRAND_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-rgd btn-rgd-whatsapp">
                  <WhatsAppIcon className="w-4 h-4" />
                  Confirm via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    onClose();
                  }}
                  className="btn-rgd btn-rgd-secondary"
                >
                  Close &amp; Clear Demo Bag
                </button>
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && step !== 'done' && (
          <div className="p-5 border-t border-[#E2D8C9] bg-[#F3EDE2] space-y-3">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#5B4E47]">Subtotal</span>
              <span className="font-medium text-[#2C221E] tabular-nums">{formatAed(subtotal)}</span>
            </div>
            <p className="text-[11.5px] text-[#6E6159]">
              Complimentary insured delivery on eligible orders.
            </p>
            <div className="flex items-center gap-2.5">
              {step === 'checkout' && (
                <button type="button" onClick={() => setStep('cart')} className="btn-rgd btn-rgd-secondary">
                  Back
                </button>
              )}
              <button
                type="button"
                onClick={() => setStep(step === 'cart' ? 'checkout' : 'done')}
                className="btn-rgd btn-rgd-primary flex-1"
              >
                {step === 'cart' ? 'Proceed to Checkout' : 'Preview Demo Order'}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

/* ---------------- WISHLIST PAGE ---------------- */
export function WishlistPage({
  products,
  wishlistIds,
  onNavigateHome,
  onOpenCollection,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart,
}: {
  products: Product[];
  wishlistIds: string[];
  onNavigateHome: () => void;
  onOpenCollection: () => void;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (productId: string, metal: MetalOption, quantity: number, size?: string) => void;
}) {
  const saved = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 md:py-12 min-h-[65vh] rgd-enter">
      <nav aria-label="Breadcrumb" className="text-[12px] text-[#6E6159] mb-4">
        <button type="button" onClick={onNavigateHome} className="hover:text-[#2C221E]">
          Home
        </button>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-[#2C221E]">Wishlist</span>
      </nav>

      <h1 className="font-serif text-[32px] sm:text-[42px] text-[#2C221E]">
        Saved Wishlist ({saved.length})
      </h1>

      {saved.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-[#F3EDE2] border border-[#E2D8C9] p-10 text-center">
          <p className="font-serif text-[26px] text-[#2C221E]">No Saved Creations Yet</p>
          <p className="mt-2 text-[14px] text-[#5B4E47] max-w-[42ch] mx-auto">
            Tap the heart icon on any piece across our collection to curate your personal shortlist.
          </p>
          <div className="mt-6">
            <button type="button" onClick={onOpenCollection} className="btn-rgd btn-rgd-primary">
              Explore Collections
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 rgd-grid-products">
          {saved.map((item) => (
            <article key={item.id} className="rgd-grid-child rounded-2xl bg-[#F3EDE2] border border-[#E2D8C9] overflow-hidden flex flex-col">
              <div className="relative aspect-square bg-[#EAE2D6]">
                <button type="button" onClick={() => onOpenProduct(item.id)} className="w-full h-full block">
                  <ProductVisual variant={item.artwork} alt={item.name} metal={item.availableMetals[0]} imageUrl={item.imageUrl} />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(item.id)}
                  aria-label={`Remove ${item.name} from wishlist`}
                  className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-[#F8F5EF]/95 border border-[#DED4C5] flex items-center justify-center text-[#2C221E]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-3">
                <div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.06em] text-[#6E6159]">
                    {item.origin} · {item.shape} · {item.caratLabel}
                  </p>
                  <h2 className="mt-1 font-serif text-[17px] sm:text-[20px] leading-snug text-[#2C221E]">
                    {item.name}
                  </h2>
                  <p className="mt-1 text-[13px] font-medium tabular-nums text-[#2C221E]">
                    {formatAed(item.priceAed)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(item.id, item.availableMetals[0], 1, item.availableSizes?.[0])}
                  className="btn-rgd btn-rgd-primary"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

/* ---------------- ARTICLE READER MODAL ---------------- */
export function ArticleModal({ article, onClose }: { article: Article | null; onClose: () => void }) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={article.title}>
      <div className="fixed inset-0 bg-[#2C221E]/55" onClick={onClose} />
      <article className="relative z-10 w-full max-w-[680px] max-h-[88vh] overflow-y-auto rounded-2xl bg-[#F8F5EF] border border-[#DED4C5] rgd-enter">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#F8F5EF]/95 border border-[#DED4C5] flex items-center justify-center text-[#2C221E] hover:bg-[#EAE2D6]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[16/9] w-full bg-[#EAE2D6]">
          <ArticleVisual visualId={article.visualId} alt={article.title} imageUrl={article.imageUrl} />
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-[11px] uppercase tracking-[0.1em] text-[#9A783F]">
            {article.label} · {article.readTime}
          </p>
          <h2 className="mt-2 font-serif text-[28px] sm:text-[34px] leading-[1.15] text-[#2C221E]">
            {article.title}
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-[#4B3F38]">
            {article.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-8 pt-5 border-t border-[#E2D8C9]">
            <button type="button" onClick={onClose} className="btn-rgd btn-rgd-secondary">
              Back to Journal
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

/* ---------------- LEGAL POLICY MODAL ---------------- */
export function LegalPolicyModal({ policyKey, onClose }: { policyKey: LegalPolicyKey | null; onClose: () => void }) {
  useEffect(() => {
    if (!policyKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [policyKey, onClose]);

  if (!policyKey) return null;
  const policy = LEGAL_POLICIES[policyKey];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={policy.title}>
      <div className="fixed inset-0 bg-[#2C221E]/55" onClick={onClose} />
      <div className="relative z-10 w-full max-w-[540px] rounded-2xl bg-[#F8F5EF] border border-[#DED4C5] p-6 sm:p-8 rgd-enter">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close policy"
          className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6]"
        >
          <X className="w-4 h-4" />
        </button>
        <h2 className="font-serif text-[28px] text-[#2C221E]">{policy.title}</h2>
        <div className="mt-5 space-y-4">
          {policy.sections.map((s) => (
            <div key={s.heading}>
              <h3 className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#9A783F]">{s.heading}</h3>
              <p className="mt-1 text-[14px] leading-relaxed text-[#5B4E47]">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <button type="button" onClick={onClose} className="btn-rgd btn-rgd-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
