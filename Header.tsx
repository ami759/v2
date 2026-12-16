import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import type { JacketCategory } from '../data/products';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onSelectFilterAndScroll: (filter: JacketCategory) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenMobileNav: () => void;
}

export function Header({
  cartCount,
  wishlistCount,
  onSelectFilterAndScroll,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenCart,
  onOpenMobileNav,
}: HeaderProps) {
  return (
    <header
      id="site-header"
      className="fixed top-0 inset-x-0 z-40 transition-colors duration-300 bg-dark-surface/80 backdrop-blur-md border-b border-dark-outline-variant/40 text-dark-on-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Logo */}
        <a
          href="#hero-showroom"
          className="flex items-center gap-gutter-sm group shrink-0"
        >
          <span className="w-9 h-9 rounded-full border border-accent flex items-center justify-center text-accent font-display text-headline-sm">
            V
          </span>
          <div className="flex flex-col">
            <span className="font-display text-headline-md tracking-wider leading-none whitespace-nowrap">
              ATELIER VÉRA
            </span>
            <span className="font-label text-label-sm opacity-75 whitespace-nowrap">
              خانه کاپشن سه‌بعدی
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-gutter-lg">
          <a
            href="#hero-showroom"
            className="font-label text-label-lg hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            خانه
          </a>
          <a
            href="#collection"
            className="font-label text-label-lg hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            فروشگاه
          </a>
          <a
            href="#collection"
            onClick={() => onSelectFilterAndScroll('men')}
            className="font-label text-label-lg hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            مردانه
          </a>
          <a
            href="#collection"
            onClick={() => onSelectFilterAndScroll('women')}
            className="font-label text-label-lg hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            زنانه
          </a>
          <a
            href="#brand-experience"
            className="font-label text-label-lg hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            درباره ما
          </a>
          <a
            href="#site-footer"
            className="font-label text-label-lg hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            تماس
          </a>
        </nav>

        {/* Global Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="جستجوی محصول"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="حساب کاربری"
            className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <User className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="علاقه‌مندی‌ها"
            className="hidden sm:flex relative w-10 h-10 rounded-full items-center justify-center hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <Heart className="w-5 h-5" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-dark-on-primary font-mono text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Trigger with Numeric Badge */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="سبد خرید"
            className="relative inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-md hidden sm:inline">
              سبد خرید
            </span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-gutter-xs rounded-full bg-light-primary text-light-on-primary tabular-nums font-label text-label-sm">
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="باز کردن منو"
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
