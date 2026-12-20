import { memo } from 'react';
import { Heart } from 'lucide-react';
import { formatAed } from '../data/catalog';
import type { Product } from '../types';
import { ProductVisual } from './JewelleryArtwork';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onQuickView: (productId: string) => void;
  loading?: 'eager' | 'lazy';
}

export const ProductCard = memo(function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  loading = 'lazy',
}: ProductCardProps) {
  const metadata = `${product.origin.toUpperCase()} · ${product.shape.toUpperCase()} · ${product.caratLabel}`;

  return (
    <article className="rgd-grid-child group flex flex-col h-full bg-[#F3EDE2] rounded-2xl overflow-hidden border border-[#E5DCCD] transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] md:aspect-square w-full overflow-hidden bg-[#EAE2D6]">
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="block w-full h-full text-left focus-visible:outline-offset-[-2px]"
          aria-label={`View details for ${product.name}`}
        >
          <ProductVisual
            variant={product.artwork}
            imageUrl={product.imageUrl}
            alt={product.name}
            metal={product.availableMetals[0]}
            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            loading={loading}
          />
        </button>

        {product.availability === 'Ready to Ship' && (
          <span className="absolute top-2 left-2 md:top-2.5 md:left-2.5 inline-flex items-center px-2 py-0.5 md:px-2.5 md:py-1 rounded-full bg-[#F8F5EF]/95 text-[#2C221E] text-[8.5px] sm:text-[10px] font-medium tracking-[0.07em] uppercase border border-[#DED4C5]/80 pointer-events-none">
            Ready to Ship
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          className="absolute top-2 right-2 md:top-2.5 md:right-2.5 w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#F8F5EF]/95 border border-[#DED4C5]/80 flex items-center justify-center text-[#2C221E] transition-colors duration-150 hover:bg-[#EAE2D6]"
        >
          <Heart
            className="w-3.5 h-3.5 md:w-4 md:h-4"
            strokeWidth={1.6}
            fill={isWishlisted ? '#2C221E' : 'none'}
          />
        </button>
      </div>

      <div className="flex flex-col flex-1 justify-start md:justify-between px-2.5 py-2 md:p-4 gap-1.5 md:gap-3">
        <div className="min-w-0">
          <p className="text-[9px] sm:text-[11px] font-medium tracking-[0.04em] sm:tracking-[0.06em] text-[#6E6159] uppercase leading-tight truncate">
            {metadata}
          </p>
          <button
            type="button"
            onClick={() => onOpenProduct(product.id)}
            className="mt-0.5 md:mt-1 text-left w-full"
          >
            <h3 className="font-serif text-[14px] sm:text-[19px] leading-tight md:leading-snug font-medium text-[#2C221E] group-hover:text-[#7F6234] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between gap-1.5 pt-1.5 md:pt-2 border-t border-[#E3D9C8]">
          <span className="text-[11px] sm:text-[14px] font-medium text-[#2C221E] tabular-nums whitespace-nowrap">
            {formatAed(product.priceAed)}
          </span>
          <button
            type="button"
            onClick={() => onQuickView(product.id)}
            className="text-[9px] sm:text-[11px] font-medium tracking-[0.04em] sm:tracking-[0.07em] uppercase text-[#2C221E] underline underline-offset-4 decoration-[#C6A46A] hover:text-[#7F6234] whitespace-nowrap shrink-0 py-0.5 md:py-1"
          >
            Quick View
          </button>
        </div>
      </div>
    </article>
  );
});
