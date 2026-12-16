import { Heart, LayoutGrid, ShoppingCart, View } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  PRODUCTS,
  formatPrice,
  type JacketCategory,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface CollectionSectionProps {
  activeFilter: JacketCategory;
  collectionView: 'grid' | 'rack';
  wishlistIds: string[];
  onFilterChange: (filter: JacketCategory) => void;
  onViewChange: (mode: 'grid' | 'rack') => void;
  onInspectJacket: (id: string) => void;
  onQuickAdd: (id: string) => void;
  onToggleWishlist: (id: string) => void;
}

export function CollectionSection({
  activeFilter,
  collectionView,
  wishlistIds,
  onFilterChange,
  onViewChange,
  onInspectJacket,
  onQuickAdd,
  onToggleWishlist,
}: CollectionSectionProps) {
  const filteredProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section
      id="collection"
      className="py-section bg-light-surface text-light-on-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        {/* Section Header + View Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-light-secondary uppercase">
              CURATED ARCHIVE · 06 PIECES
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              کلکسیون تعاملی کاپشن‌ها
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              تمامی محصولات مستقیماً بر اساس نمونه‌های واقعی شما با حفظ دقیق فرم یقه، زیپ، دوخت و رنگ‌بندی اصلی ارائه شده‌اند.
            </p>
          </div>

          {/* Grid vs Rack View Toggle */}
          <div className="inline-flex items-center p-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant self-start shrink-0">
            <button
              type="button"
              onClick={() => onViewChange('grid')}
              aria-pressed={collectionView === 'grid'}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                collectionView === 'grid'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-md">نمای گرید</span>
            </button>
            <button
              type="button"
              onClick={() => onViewChange('rack')}
              aria-pressed={collectionView === 'rack'}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                collectionView === 'rack'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <View className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-md">نمای رگال</span>
            </button>
          </div>
        </div>

        {/* 8 Category Filter Controls */}
        <div
          id="collection-filters"
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="فیلتر دسته‌بندی کاپشن‌ها"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onFilterChange(filter.id)}
                aria-pressed={isSelected}
                className={`inline-flex items-center px-gutter-md py-gutter-sm rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high'
                }`}
              >
                <span className="font-label text-label-md">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Collection Container (Grid or Rack Strip) */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center">
            <p className="font-body text-body-lg text-light-on-surface-variant">
              در این دسته‌بندی محصولی یافت نشد.
            </p>
          </div>
        ) : (
          <div
            className={
              collectionView === 'rack'
                ? 'flex items-stretch gap-gutter-lg overflow-x-auto pb-gutter-md snap-x'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch'
            }
          >
            {filteredProducts.map((p) => {
              const isWishlisted = wishlistIds.includes(p.id);
              return (
                <article
                  key={p.id}
                  className={`${
                    collectionView === 'rack' ? 'min-w-[300px] snap-center' : ''
                  } rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md shadow-sm hover:border-light-primary transition-colors`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="relative w-full h-72 rounded bg-light-surface-container overflow-hidden group">
                      <button
                        type="button"
                        onClick={() => onInspectJacket(p.id)}
                        className="w-full h-full block cursor-pointer"
                        aria-label={`بررسی ${p.name}`}
                      >
                        <ResilientImage
                          src={p.image}
                          alt={p.name}
                          fallbackTitle={p.name}
                          fallbackColorHex={p.colorHex}
                          className="w-full h-full object-contain p-gutter-sm group-hover:scale-105 transition-transform duration-300 ease-out"
                        />
                      </button>

                      <span className="pointer-events-none absolute top-gutter-sm right-gutter-sm px-gutter-sm py-gutter-xs rounded-full bg-dark-surface/80 text-dark-on-surface font-mono text-label-sm">
                        {p.id}
                      </span>

                      {p.originalPrice && (
                        <span className="pointer-events-none absolute top-gutter-sm left-gutter-sm px-gutter-sm py-gutter-xs rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
                          تخفیف
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => onToggleWishlist(p.id)}
                        aria-label={
                          isWishlisted
                            ? 'حذف از علاقه‌مندی‌ها'
                            : 'افزودن به علاقه‌مندی‌ها'
                        }
                        aria-pressed={isWishlisted}
                        className="absolute bottom-gutter-sm left-gutter-sm w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant flex items-center justify-center text-light-primary hover:border-light-primary transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isWishlisted ? 'fill-light-primary text-light-primary' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-mono text-label-md text-light-secondary">
                          {p.brand}
                        </span>
                        <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                          <span
                            className="w-3 h-3 rounded-full border border-light-outline shrink-0"
                            style={{ backgroundColor: p.colorHex }}
                          />
                          {p.colorName}
                        </span>
                      </div>
                      <h3 className="font-display text-headline-sm text-light-on-surface">
                        {p.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {p.faName}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                    <div className="flex items-baseline justify-between gap-gutter-sm">
                      <span className="font-mono text-title-md text-light-primary tabular-nums">
                        {formatPrice(p.price)}
                      </span>
                      {p.originalPrice && (
                        <span className="font-mono text-label-md text-light-on-surface-variant line-through tabular-nums">
                          {formatPrice(p.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => onInspectJacket(p.id)}
                        className="flex-1 px-gutter-md py-gutter-sm rounded-full border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary font-label text-label-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        جداسازی از رگال
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(p.id)}
                        aria-label="افزودن سریع به سبد خرید"
                        className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                      >
                        <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
