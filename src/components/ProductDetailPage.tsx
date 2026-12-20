import { useEffect, useState } from 'react';
import { ChevronDown, Heart, Minus, Plus, RotateCw } from 'lucide-react';
import { formatAed } from '../data/catalog';
import type { MetalOption, Product } from '../types';
import { ProductVisual } from './JewelleryArtwork';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  wishlistIds: string[];
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, metal: MetalOption, quantity: number, size?: string) => void;
  onBuyNow: (productId: string, metal: MetalOption, quantity: number, size?: string) => void;
  onNavigateHome: () => void;
  onOpenCollection: () => void;
  onOpenProduct: (productId: string) => void;
  onQuickView: (productId: string) => void;
}

export function ProductDetailPage({
  product,
  allProducts,
  wishlistIds,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onNavigateHome,
  onOpenCollection,
  onOpenProduct,
  onQuickView,
}: ProductDetailPageProps) {
  const [selectedArtworkIdx, setSelectedArtworkIdx] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState<MetalOption>(product.availableMetals[0]);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.availableSizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [openSpec, setOpenSpec] = useState<number | null>(0);
  const [show360Preview, setShow360Preview] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    setSelectedArtworkIdx(0);
    setSelectedMetal(product.availableMetals[0]);
    setSelectedSize(product.availableSizes?.[0]);
    setQuantity(1);
    setOpenSpec(0);
    setShow360Preview(false);
    setAddedNotice(false);
  }, [product]);

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const scoreA = (a.category === product.category ? 2 : 0) + (a.origin === product.origin ? 1 : 0);
      const scoreB = (b.category === product.category ? 2 : 0) + (b.origin === product.origin ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, 6);

  const specRows = [
    { label: 'Diamond Details', value: product.specs.diamondDetails },
    { label: 'Metal & Material', value: product.specs.metalAndMaterial },
    { label: 'Dimensions & Weight', value: product.specs.dimensionsAndWeight },
    { label: 'Craftsmanship', value: product.specs.craftsmanship },
    { label: 'Certification', value: product.specs.certification },
    { label: 'Shipping & Returns', value: product.specs.shippingAndReturns },
  ];

  const handleAdd = () => {
    onAddToCart(product.id, selectedMetal, quantity, selectedSize);
    setAddedNotice(true);
    window.setTimeout(() => setAddedNotice(false), 2600);
  };

  return (
    <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 md:py-12 rgd-enter">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-[12px] text-[#6E6159] mb-6">
        <button type="button" onClick={onNavigateHome} className="hover:text-[#2C221E]">
          Home
        </button>
        <span className="mx-2" aria-hidden="true">/</span>
        <button type="button" onClick={onOpenCollection} className="hover:text-[#2C221E]">
          {product.category}
        </button>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-[#2C221E]">{product.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#EAE2D6] border border-[#E2D8C9]">
            <ProductVisual
              variant={product.galleryArtworks[selectedArtworkIdx] ?? product.artwork}
              imageUrl={product.imageUrl}
              alt={`${product.name} in ${selectedMetal}`}
              metal={selectedMetal}
              loading="eager"
            />
            {product.availability === 'Ready to Ship' && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F8F5EF]/95 text-[#2C221E] text-[10.5px] uppercase tracking-[0.08em] font-medium border border-[#DED4C5]">
                Ready to Ship
              </span>
            )}
            <button
              type="button"
              onClick={() => setShow360Preview((v) => !v)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[#F8F5EF]/95 text-[#2C221E] border border-[#DED4C5] text-[11px] font-medium uppercase tracking-[0.08em] hover:bg-[#EAE2D6] transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" strokeWidth={1.7} />
              360° View
            </button>
          </div>

          {show360Preview && (
            <div className="mt-3 rounded-xl bg-[#F3EDE2] border border-[#C6A46A]/60 px-4 py-3 text-[13px] text-[#5B4E47]">
              <strong className="text-[#2C221E] font-medium">360° Preview Unavailable:</strong> Interactive 360-degree photography has not yet been uploaded for this piece. Request a live viewing video via WhatsApp from GrtACarat.
            </div>
          )}

          {product.galleryArtworks.length > 1 && (
            <div className="mt-3 flex items-center gap-3">
              {product.galleryArtworks.map((art, idx) => (
                <button
                  key={`${art}-${idx}`}
                  type="button"
                  onClick={() => setSelectedArtworkIdx(idx)}
                  aria-label={`View image ${idx + 1} for ${product.name}`}
                  className={`w-20 h-20 rounded-xl overflow-hidden bg-[#EAE2D6] border transition-colors ${
                    selectedArtworkIdx === idx ? 'border-[#2C221E] ring-1 ring-[#C6A46A]' : 'border-[#E2D8C9] hover:border-[#C6A46A]'
                  }`}
                >
                  <ProductVisual variant={art} imageUrl={idx === 0 ? product.imageUrl : undefined} alt={`${product.name} thumbnail ${idx + 1}`} metal={selectedMetal} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Purchase Module */}
        <div className="lg:col-span-6 flex flex-col">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9A783F]">
            {product.origin} · {product.shape} Cut · {product.caratLabel}
            {product.setting ? ` · ${product.setting}` : ''}
          </p>
          <h1 className="mt-2 font-serif text-[32px] sm:text-[40px] leading-[1.1] text-[#2C221E]">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-4">
            <p className="text-[22px] sm:text-[24px] font-medium text-[#2C221E] tabular-nums">
              {formatAed(product.priceAed)}
            </p>
            <span className="text-[12px] text-[#6E6159]">
              Availability: <span className="text-[#2C221E] font-medium">{product.availability}</span>
            </span>
          </div>

          <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5B4E47] max-w-[58ch]">
            {product.description}
          </p>

          {/* Metal selection */}
          <div className="mt-6 pt-6 border-t border-[#E2D8C9]">
            <p className="text-[11.5px] uppercase tracking-[0.08em] text-[#6E6159] mb-2.5">
              Metal: <span className="text-[#2C221E] font-medium">{selectedMetal}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.availableMetals.map((metal) => {
                const active = selectedMetal === metal;
                return (
                  <button
                    key={metal}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    aria-pressed={active}
                    className={`h-10 px-4 rounded-full text-[12px] border transition-colors ${
                      active
                        ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                        : 'bg-[#F3EDE2] text-[#2C221E] border-[#D8CDBC] hover:border-[#C6A46A]'
                    }`}
                  >
                    {metal}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ring size selection where applicable */}
          {product.availableSizes && product.availableSizes.length > 0 && (
            <div className="mt-5">
              <p className="text-[11.5px] uppercase tracking-[0.08em] text-[#6E6159] mb-2.5">
                Ring Size (EU): <span className="text-[#2C221E] font-medium">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.availableSizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`w-11 h-10 rounded-full text-[12.5px] tabular-nums border transition-colors ${
                        active
                          ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                          : 'bg-[#F3EDE2] text-[#2C221E] border-[#D8CDBC] hover:border-[#C6A46A]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center h-11 rounded-full border border-[#D8CDBC] bg-[#F3EDE2]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-full flex items-center justify-center text-[#2C221E] hover:text-[#7F6234]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-[13px] font-medium tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-full flex items-center justify-center text-[#2C221E] hover:text-[#7F6234]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button type="button" onClick={handleAdd} className="btn-rgd btn-rgd-primary">
              Add to Cart
            </button>

            <button
              type="button"
              onClick={() => onBuyNow(product.id, selectedMetal, quantity, selectedSize)}
              className="btn-rgd btn-rgd-secondary"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={isWishlisted}
              className="w-11 h-11 rounded-full border border-[#D8CDBC] bg-[#F3EDE2] flex items-center justify-center text-[#2C221E] hover:border-[#2C221E] transition-colors"
            >
              <Heart className="w-4 h-4" strokeWidth={1.6} fill={isWishlisted ? '#2C221E' : 'none'} />
            </button>
          </div>

          {addedNotice && (
            <p className="mt-3 text-[13px] text-[#2C221E]" role="status">
              Added {quantity} × {product.name} ({selectedMetal}) to your shopping bag.
            </p>
          )}

          {/* Exactly 6 Specification Accordions */}
          <div className="mt-8 border-t border-[#E2D8C9] divide-y divide-[#E2D8C9] border-b">
            {specRows.map((row, idx) => {
              const isOpen = openSpec === idx;
              return (
                <div key={row.label}>
                  <button
                    type="button"
                    onClick={() => setOpenSpec(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 flex items-center justify-between text-left text-[13.5px] font-medium text-[#2C221E]"
                  >
                    <span>{row.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9A783F] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-[13.5px] leading-relaxed text-[#5B4E47]">
                      {row.value}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 md:mt-20">
        <h2 className="font-serif text-[28px] sm:text-[34px] text-[#2C221E] mb-6 md:mb-8">
          You May Also Love
        </h2>
        <div className="rgd-grid-products">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
