import {
  FEATURED_TABS,
  PRODUCTS,
  formatPrice,
  type FeaturedTab,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface FeaturedSectionProps {
  activeTab: FeaturedTab;
  onTabChange: (tab: FeaturedTab) => void;
  onInspectJacket: (id: string) => void;
}

export function FeaturedSection({
  activeTab,
  onTabChange,
  onInspectJacket,
}: FeaturedSectionProps) {
  const items = PRODUCTS.filter((p) => p.featured.includes(activeTab)).slice(0, 3);

  return (
    <section
      id="featured"
      className="py-section bg-light-surface-container text-light-on-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-light-secondary uppercase">
              ATELIER SELECTION
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              محصولات منتخب فصل
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="تب‌های محصولات منتخب"
          >
            {FEATURED_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {items.map((p) => (
            <article
              key={p.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md shadow-sm hover:border-light-primary transition-colors"
            >
              <button
                type="button"
                onClick={() => onInspectJacket(p.id)}
                className="w-full h-64 rounded bg-light-surface-container overflow-hidden cursor-pointer block"
                aria-label={`بررسی سه‌بعدی ${p.name}`}
              >
                <ResilientImage
                  src={p.image}
                  alt={p.name}
                  fallbackTitle={p.name}
                  fallbackColorHex={p.colorHex}
                  className="w-full h-full object-contain p-gutter-sm hover:scale-105 transition-transform duration-300"
                />
              </button>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-display text-headline-sm text-light-on-surface">
                  {p.name}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {p.faName}
                </p>
              </div>

              <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant gap-gutter-sm">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {formatPrice(p.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onInspectJacket(p.id)}
                  className="font-label text-label-md text-light-secondary hover:text-light-primary underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  بررسی سه‌بعدی
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
