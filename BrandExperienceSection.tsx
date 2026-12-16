import { BRAND_EXPERIENCE_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

export function BrandExperienceSection() {
  return (
    <section
      id="brand-experience"
      className="py-section bg-dark-surface-container-low text-dark-on-surface overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <span className="font-mono text-mono-md text-accent uppercase tracking-widest">
            CRAFTSMANSHIP &amp; ARCHITECTURE
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
            از آتلیه فیزیکی تا فضای سه‌بعدی؛ هر دوخت، یک امضا
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty leading-relaxed">
            در ATELIER VÉRA، خرید کاپشن یک تجربه حسی و معماری است. پارچه‌های ضدآب ژاپنی، پر غاز طبیعی با قدرت عایق‌بندی بالا و پنل‌های جیر و ابریشم ایتالیایی پیش از خرید در فضای سه‌بعدی با نورپردازی استودیویی بررسی می‌شوند.
          </p>

          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-display-md-mobile lg:text-display-md text-dark-primary tabular-nums">
                850+
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                قدرت عایق پر غاز
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-display-md-mobile lg:text-display-md text-dark-primary tabular-nums">
                360°
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                بررسی تعاملی رگال
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-display-md-mobile lg:text-display-md text-dark-primary tabular-nums">
                100%
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                اصالت و بافت واقعی
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-lg overflow-hidden border border-dark-outline-variant shadow-2xl">
            <ResilientImage
              src={BRAND_EXPERIENCE_IMAGE}
              alt="نمای داخلی آتلیه لوکس کاپشن ATELIER VÉRA"
              fallbackTitle="ATELIER VÉRA Showroom"
              className="w-full h-[380px] lg:h-[460px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/75 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-gutter-lg right-gutter-lg left-gutter-lg flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-lg text-dark-on-surface">
                نمایشگاه خصوصی زمستان ۲۰۲۶
              </span>
              <a
                href="#hero-showroom"
                className="px-gutter-md py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent font-label text-label-md transition-colors whitespace-nowrap shrink-0"
              >
                بازگشت به رگال
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
