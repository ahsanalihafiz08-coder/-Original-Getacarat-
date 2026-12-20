import { useMemo, useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import {
  ALL_CARATS,
  ALL_METALS,
  DIAMOND_SHAPES,
  INITIAL_FILTERS,
  SETTING_STYLES,
} from '../data/catalog';
import type {
  AvailabilityStatus,
  CaratBucket,
  Category,
  DiamondOrigin,
  DiamondShape,
  FilterState,
  MetalOption,
  PriceRangeKey,
  Product,
  SettingStyle,
  SortOption,
} from '../types';
import { ProductCard } from './ProductCard';

interface CollectionPageProps {
  title?: string;
  description?: string;
  products: Product[];
  filters: FilterState;
  wishlistIds: string[];
  onChangeFilters: (next: FilterState) => void;
  onNavigateHome: () => void;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onQuickView: (productId: string) => void;
}

const PRICE_RANGE_LABELS: Record<PriceRangeKey, string> = {
  all: 'All Prices',
  'under-10k': 'Under AED 10,000',
  '10k-20k': 'AED 10,000 – 20,000',
  '20k-35k': 'AED 20,000 – 35,000',
  'over-35k': 'Above AED 35,000',
};

function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  switch (range) {
    case 'under-10k':
      return price < 10000;
    case '10k-20k':
      return price >= 10000 && price <= 20000;
    case '20k-35k':
      return price > 20000 && price <= 35000;
    case 'over-35k':
      return price > 35000;
    default:
      return true;
  }
}

export function CollectionPage({
  title,
  description,
  products,
  filters,
  wishlistIds,
  onChangeFilters,
  onNavigateHome,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
}: CollectionPageProps) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (filters.collectionGroup && p.collectionGroup !== filters.collectionGroup) return false;
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.origin !== 'all' && p.origin !== filters.origin) return false;
      if (filters.setting !== 'all' && p.setting !== filters.setting) return false;
      if (filters.shape !== 'all' && p.shape !== filters.shape) return false;
      if (filters.metal !== 'all' && !p.availableMetals.includes(filters.metal)) return false;
      if (filters.carat !== 'all' && p.caratBucket !== filters.carat) return false;
      if (filters.availability !== 'all' && p.availability !== filters.availability) return false;
      if (!matchesPriceRange(p.priceAed, filters.priceRange)) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.origin} ${p.shape} ${p.setting ?? ''} ${p.caratLabel} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filters.sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceAed - b.priceAed);
    }
    if (filters.sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceAed - a.priceAed);
    }
    return list;
  }, [products, filters]);

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (filters.collectionGroup) {
    activeChips.push({
      label: filters.collectionGroup.split(':')[1] || filters.collectionGroup,
      onRemove: () => onChangeFilters({ ...filters, collectionGroup: undefined }),
    });
  }
  if (filters.category !== 'all') {
    activeChips.push({
      label: filters.category,
      onRemove: () => onChangeFilters({ ...filters, category: 'all' }),
    });
  }
  if (filters.origin !== 'all') {
    activeChips.push({
      label: filters.origin,
      onRemove: () => onChangeFilters({ ...filters, origin: 'all' }),
    });
  }
  if (filters.setting !== 'all') {
    activeChips.push({
      label: filters.setting,
      onRemove: () => onChangeFilters({ ...filters, setting: 'all' }),
    });
  }
  if (filters.shape !== 'all') {
    activeChips.push({
      label: `${filters.shape} Cut`,
      onRemove: () => onChangeFilters({ ...filters, shape: 'all' }),
    });
  }
  if (filters.metal !== 'all') {
    activeChips.push({
      label: filters.metal,
      onRemove: () => onChangeFilters({ ...filters, metal: 'all' }),
    });
  }
  if (filters.carat !== 'all') {
    activeChips.push({
      label: filters.carat,
      onRemove: () => onChangeFilters({ ...filters, carat: 'all' }),
    });
  }
  if (filters.availability !== 'all') {
    activeChips.push({
      label: filters.availability,
      onRemove: () => onChangeFilters({ ...filters, availability: 'all' }),
    });
  }
  if (filters.priceRange !== 'all') {
    activeChips.push({
      label: PRICE_RANGE_LABELS[filters.priceRange],
      onRemove: () => onChangeFilters({ ...filters, priceRange: 'all' }),
    });
  }
  if (filters.searchQuery.trim()) {
    activeChips.push({
      label: `Search: ${filters.searchQuery.trim()}`,
      onRemove: () => onChangeFilters({ ...filters, searchQuery: '' }),
    });
  }

  const hasRefinementFilters = activeChips.length > 0;

  const updateFilter = <K extends keyof FilterState>(key: K, val: FilterState[K]) => {
    const clearGroup =
      key === 'category' || key === 'setting' || key === 'shape' ? { collectionGroup: undefined } : {};
    onChangeFilters({ ...filters, ...clearGroup, [key]: val });
  };

  const renderFilterGroups = () => (
    <div className="space-y-6 text-[13px]">
      {/* Category */}
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6159] mb-2.5">
          Category
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'Rings', 'Pendants', 'Earrings', 'Bracelets'] as (Category | 'all')[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => updateFilter('category', cat)}
              className={`px-3 h-8 rounded-full text-[11.5px] border transition-colors ${
                filters.category === cat
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F8F5EF] text-[#2C221E] border-[#DED4C5] hover:border-[#C6A46A]'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Origin */}
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6159] mb-2.5">
          Diamond Origin
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'Natural', 'Lab Grown'] as (DiamondOrigin | 'all')[]).map((origin) => (
            <button
              key={origin}
              type="button"
              onClick={() => updateFilter('origin', origin)}
              className={`px-3 h-8 rounded-full text-[11.5px] border transition-colors ${
                filters.origin === origin
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F8F5EF] text-[#2C221E] border-[#DED4C5] hover:border-[#C6A46A]'
              }`}
            >
              {origin === 'all' ? 'All' : origin}
            </button>
          ))}
        </div>
      </div>

      {/* Setting */}
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6159] mb-2.5">
          Setting
        </h3>
        <div className="relative">
          <select
            value={filters.setting}
            onChange={(e) => updateFilter('setting', e.target.value as SettingStyle | 'all')}
            className="w-full h-10 pl-3 pr-9 rounded-lg bg-[#F8F5EF] border border-[#DED4C5] text-[13px] text-[#2C221E] appearance-none"
            aria-label="Filter by ring setting"
          >
            <option value="all">All Settings</option>
            {SETTING_STYLES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#6E6159] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Diamond Shape */}
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6159] mb-2.5">
          Diamond Shape
        </h3>
        <div className="relative">
          <select
            value={filters.shape}
            onChange={(e) => updateFilter('shape', e.target.value as DiamondShape | 'all')}
            className="w-full h-10 pl-3 pr-9 rounded-lg bg-[#F8F5EF] border border-[#DED4C5] text-[13px] text-[#2C221E] appearance-none"
            aria-label="Filter by diamond shape"
          >
            <option value="all">All Shapes</option>
            {DIAMOND_SHAPES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#6E6159] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Metal */}
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6159] mb-2.5">
          Metal
        </h3>
        <div className="relative">
          <select
            value={filters.metal}
            onChange={(e) => updateFilter('metal', e.target.value as MetalOption | 'all')}
            className="w-full h-10 pl-3 pr-9 rounded-lg bg-[#F8F5EF] border border-[#DED4C5] text-[13px] text-[#2C221E] appearance-none"
            aria-label="Filter by metal"
          >
            <option value="all">All Metals</option>
            {ALL_METALS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#6E6159] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Carat Weight */}
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6159] mb-2.5">
          Carat Weight
        </h3>
        <div className="relative">
          <select
            value={filters.carat}
            onChange={(e) => updateFilter('carat', e.target.value as CaratBucket | 'all')}
            className="w-full h-10 pl-3 pr-9 rounded-lg bg-[#F8F5EF] border border-[#DED4C5] text-[13px] text-[#2C221E] appearance-none"
            aria-label="Filter by carat weight"
          >
            <option value="all">All Carats</option>
            {ALL_CARATS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#6E6159] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6159] mb-2.5">
          Price Range
        </h3>
        <div className="relative">
          <select
            value={filters.priceRange}
            onChange={(e) => updateFilter('priceRange', e.target.value as PriceRangeKey)}
            className="w-full h-10 pl-3 pr-9 rounded-lg bg-[#F8F5EF] border border-[#DED4C5] text-[13px] text-[#2C221E] appearance-none"
            aria-label="Filter by price range"
          >
            {(Object.keys(PRICE_RANGE_LABELS) as PriceRangeKey[]).map((key) => (
              <option key={key} value={key}>{PRICE_RANGE_LABELS[key]}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#6E6159] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6159] mb-2.5">
          Availability
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'Ready to Ship', 'Made to Order'] as (AvailabilityStatus | 'all')[]).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => updateFilter('availability', status)}
              className={`px-3 h-8 rounded-full text-[11.5px] border transition-colors ${
                filters.availability === status
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F8F5EF] text-[#2C221E] border-[#DED4C5] hover:border-[#C6A46A]'
              }`}
            >
              {status === 'all' ? 'All' : status}
            </button>
          ))}
        </div>
      </div>

      {hasRefinementFilters && (
        <button
          type="button"
          onClick={() => onChangeFilters(INITIAL_FILTERS)}
          className="text-[11.5px] uppercase tracking-[0.08em] text-[#2C221E] underline underline-offset-4 decoration-[#C6A46A] hover:text-[#7F6234]"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 md:py-12 min-h-[70vh] rgd-enter">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-[12px] text-[#6E6159] mb-4">
        <button type="button" onClick={onNavigateHome} className="hover:text-[#2C221E]">
          Home
        </button>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-[#2C221E]">{title || 'Collection'}</span>
      </nav>

      {/* Header */}
      <div className="max-w-[680px]">
        <h1 className="font-serif text-[32px] sm:text-[40px] md:text-[46px] leading-[1.1] text-[#2C221E]">
          {title || 'Fine Jewellery Collection'}
        </h1>
        <p className="mt-2.5 text-[14.5px] text-[#5B4E47] leading-relaxed">
          {description ||
            'Explore curated rings, pendants, earrings, and bracelets crafted around natural and lab-grown diamonds.'}
        </p>
      </div>

      {/* Controls Bar */}
      <div className="mt-7 pb-4 border-b border-[#E2D8C9] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            aria-pressed={mobileFilterOpen || hasRefinementFilters}
            className={`lg:hidden btn-rgd ${
              mobileFilterOpen || hasRefinementFilters ? 'btn-rgd-primary' : 'btn-rgd-secondary'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}
          </button>

          {/* Desktop subtle interactive status badge */}
          <span
            className={`hidden lg:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[11px] font-medium uppercase tracking-[0.08em] border ${
              hasRefinementFilters
                ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                : 'bg-[#F3EDE2] text-[#2C221E] border-[#DED4C5]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}
          </span>

          <p className="text-[12.5px] text-[#5B4E47] tabular-nums">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'creation' : 'creations'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Quick-select Carat Weight Dropdown Pill */}
          <div className="relative">
            <select
              id="collection-carat"
              value={filters.carat}
              onChange={(e) => updateFilter('carat', e.target.value as CaratBucket | 'all')}
              aria-label="Filter by carat weight"
              className={`h-10 pl-4 pr-9 rounded-full border text-[12.5px] appearance-none cursor-pointer transition-colors ${
                filters.carat !== 'all'
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F3EDE2] text-[#2C221E] border-[#DED4C5] hover:border-[#C6A46A]'
              }`}
            >
              <option value="all">All Carats</option>
              {ALL_CARATS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown
              className={`w-3.5 h-3.5 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${
                filters.carat !== 'all' ? 'text-[#F8F5EF]' : 'text-[#2C221E]'
              }`}
            />
          </div>

          {/* Sort Dropdown Pill with properly inset chevron */}
          <div className="flex items-center gap-2">
            <label htmlFor="collection-sort" className="text-[11.5px] uppercase tracking-[0.07em] text-[#6E6159] hidden sm:inline">
              Sort
            </label>
            <div className="relative">
              <select
                id="collection-sort"
                value={filters.sortBy}
                onChange={(e) => updateFilter('sortBy', e.target.value as SortOption)}
                className="h-10 pl-4 pr-9 rounded-full bg-[#F3EDE2] border border-[#DED4C5] hover:border-[#C6A46A] text-[12.5px] text-[#2C221E] appearance-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#2C221E] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </div>

      {/* Active filter chips */}
      {activeChips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#EAE2D6] border border-[#D8CDBC] text-[11.5px] text-[#2C221E] hover:border-[#2C221E] transition-colors"
              aria-label={`Remove filter ${chip.label}`}
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => onChangeFilters(INITIAL_FILTERS)}
            className="text-[11.5px] uppercase tracking-[0.07em] text-[#6E6159] underline underline-offset-4 hover:text-[#2C221E] ms-1"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main layout: Sidebar (lg+) + Product Grid */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-2xl bg-[#F3EDE2] border border-[#E2D8C9] p-5">
            {renderFilterGroups()}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl bg-[#F3EDE2] border border-[#E2D8C9] p-8 sm:p-12 text-center">
              <h2 className="font-serif text-[26px] text-[#2C221E]">No Matching Creations</h2>
              <p className="mt-2 text-[14px] text-[#5B4E47] max-w-[44ch] mx-auto">
                No pieces match your current combination of filters. Try removing a filter or clearing all selections to view our full catalog.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onChangeFilters(INITIAL_FILTERS)}
                  className="btn-rgd btn-rgd-primary"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="rgd-grid-products">
              {filteredProducts.map((product) => (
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
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden" role="dialog" aria-modal="true" aria-label="Filter collection">
          <div className="fixed inset-0 bg-[#2C221E]/45" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative z-10 w-[86vw] max-w-[340px] h-full bg-[#F8F5EF] border-l border-[#DED4C5] flex flex-col rgd-drawer-right">
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#E2D8C9]">
              <h2 className="font-serif text-[22px] text-[#2C221E]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{renderFilterGroups()}</div>
            <div className="p-4 border-t border-[#E2D8C9] bg-[#F3EDE2]">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="btn-rgd btn-rgd-primary btn-rgd-full"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
