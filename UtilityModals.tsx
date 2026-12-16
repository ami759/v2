import { useEffect, useState } from 'react';
import { Heart, Search, ShoppingBag, User, X } from 'lucide-react';
import { PRODUCTS, formatPrice, type Product } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenAccount: () => void;
}

export function MobileNavDrawer({
  open,
  onClose,
  onOpenAccount,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-surface-dim/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="منوی موبایل"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="h-full w-72 bg-dark-surface text-dark-on-surface border-r border-dark-outline-variant p-gutter-lg shadow-2xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-gutter-md border-b border-dark-outline-variant">
            <span className="font-display text-headline-md">ATELIER VÉRA</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن منو"
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <nav className="flex flex-col gap-gutter-md pt-gutter-lg">
            <a
              href="#hero-showroom"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent transition-colors"
            >
              خانه و رگال سه‌بعدی
            </a>
            <a
              href="#collection"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent transition-colors"
            >
              کلکسیون کاپشن‌ها
            </a>
            <a
              href="#featured"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent transition-colors"
            >
              محصولات منتخب
            </a>
            <a
              href="#brand-experience"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent transition-colors"
            >
              تجربه برند
            </a>
            <a
              href="#site-footer"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent transition-colors"
            >
              تماس و پشتیبانی
            </a>
          </nav>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenAccount();
          }}
          className="flex items-center justify-center gap-gutter-sm py-gutter-sm px-gutter-md rounded-full border border-dark-outline-variant hover:border-accent hover:text-accent font-label text-label-lg transition-colors cursor-pointer"
        >
          <User className="w-4 h-4" aria-hidden="true" />
          <span>پنل کاربری</span>
        </button>
      </div>
    </div>
  );
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (id: string) => void;
}

export function SearchModal({
  open,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.faName.includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.colorName.includes(q) ||
          p.specs.includes(q)
      )
    : PRODUCTS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-gutter-md bg-dark-surface-dim/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی کاپشن‌ها"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden">
        <div className="flex items-center gap-gutter-sm p-gutter-md border-b border-light-outline-variant">
          <Search className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو بر اساس برند (Tod's, Roots, Geneva)، رنگ یا مدل..."
            className="flex-1 bg-transparent font-body text-body-md text-light-on-surface focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جستجو"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-gutter-md flex flex-col gap-gutter-sm">
          {matches.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant text-center py-gutter-lg">
              کاپشنی مطابق جستجوی شما یافت نشد.
            </p>
          ) : (
            matches.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(p.id);
                }}
                className="flex items-center gap-gutter-md p-gutter-sm rounded border border-light-outline-variant/60 hover:border-light-primary hover:bg-light-surface-container-low text-right transition-colors cursor-pointer"
              >
                <ResilientImage
                  src={p.image}
                  alt={p.name}
                  fallbackTitle={p.name}
                  className="w-14 h-16 object-contain rounded bg-light-surface-container shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-title-md text-light-on-surface truncate">
                      {p.name}
                    </span>
                    <span className="font-mono text-label-md text-light-primary tabular-nums shrink-0">
                      {formatPrice(p.price)}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant truncate">
                    {p.faName}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onInspect: (id: string) => void;
  onRemove: (id: string) => void;
  onQuickAdd: (id: string) => void;
}

export function WishlistDrawer({
  open,
  products,
  onClose,
  onInspect,
  onRemove,
  onQuickAdd,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-surface-dim/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="لیست علاقه‌مندی‌ها"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="h-full w-full max-w-md bg-light-surface-container-lowest text-light-on-surface border-r border-light-outline-variant p-gutter-lg shadow-2xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between pb-gutter-md border-b border-light-outline-variant">
          <div className="flex items-center gap-gutter-sm">
            <Heart className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <h2 className="font-headline text-title-md text-light-on-surface">
              لیست علاقه‌مندی‌ها
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن علاقه‌مندی‌ها"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-gutter-md">
          {products.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant text-center py-gutter-xl">
              هنوز کاپشنی به علاقه‌مندی‌های خود اضافه نکرده‌اید.
            </p>
          ) : (
            products.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-gutter-md p-gutter-sm rounded border border-light-outline-variant bg-light-surface"
              >
                <ResilientImage
                  src={p.image}
                  alt={p.name}
                  fallbackTitle={p.name}
                  className="w-16 h-20 object-contain rounded bg-light-surface-container shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <span className="font-display text-title-md text-light-on-surface truncate">
                    {p.name}
                  </span>
                  <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                    {formatPrice(p.price)}
                  </span>
                  <div className="flex items-center gap-gutter-sm pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onInspect(p.id);
                      }}
                      className="font-label text-label-sm text-light-primary underline cursor-pointer"
                    >
                      بررسی سه‌بعدی
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(p.id)}
                      className="inline-flex items-center gap-1 font-label text-label-sm text-light-secondary hover:text-light-primary cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>افزودن به سبد</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(p.id)}
                      className="mr-auto font-label text-label-sm text-light-error hover:underline cursor-pointer"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
