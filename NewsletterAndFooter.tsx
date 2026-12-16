import { useState, type FormEvent } from 'react';
import { Check, Download } from 'lucide-react';

export function NewsletterAndFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleDownloadZip = async () => {
    try {
      setDownloading(true);
      const res = await fetch('/atelier-vera-dist.zip');
      if (!res.ok) throw new Error('Failed to fetch zip');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'atelier-vera-dist.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      {/* SECTION 5: MINIMAL NEWSLETTER */}
      <section className="py-gutter-xl lg:py-section bg-light-surface-container-high text-light-on-surface border-t border-light-outline-variant">
        <div className="max-w-3xl mx-auto px-gutter-md text-center flex flex-col items-center gap-gutter-md">
          <span className="font-mono text-mono-md text-light-secondary uppercase">
            PRIVATE ACCESS
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            عضویت در خبرنامه کلکسیون‌های محدود
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            پیش از عرضه عمومی، از ورود مدل‌های جدید سه‌بعدی و نسخه‌های محدود آگاه شوید.
          </p>

          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md flex flex-col sm:flex-row items-stretch gap-gutter-sm mt-gutter-sm"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ایمیل خود را وارد کنید..."
              aria-label="آدرس ایمیل"
              className="flex-1 px-gutter-lg py-gutter-md rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
            />
            <button
              type="submit"
              className="px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              عضویت
            </button>
          </form>

          {subscribed && (
            <p className="inline-flex items-center gap-gutter-xs font-label text-label-md text-success">
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>عضویت شما با موفقیت ثبت شد.</span>
            </p>
          )}
        </div>
      </section>

      {/* SECTION 6: COMPLETE FOOTER */}
      <footer
        id="site-footer"
        className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant/40 pt-gutter-xl pb-gutter-lg"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-dark-outline-variant/40">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-8 rounded-full border border-accent flex items-center justify-center text-accent font-display text-title-md">
                V
              </span>
              <span className="font-display text-headline-md tracking-wider">
                ATELIER VÉRA
              </span>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              فروشگاه اینترنتی سه‌بعدی پوشاک لوکس زمستانی؛ تلفیق طراحی مینیمال، نورپردازی استودیویی و بررسی واقعی محصولات.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-dark-on-surface mb-gutter-xs">
              درباره و قوانین
            </h3>
            <a
              href="#brand-experience"
              className="font-body text-body-md text-dark-on-surface-variant hover:text-accent transition-colors"
            >
              درباره ما
            </a>
            <a
              href="#collection"
              className="font-body text-body-md text-dark-on-surface-variant hover:text-accent transition-colors"
            >
              قوانین خرید و بازگشت
            </a>
            <a
              href="#collection"
              className="font-body text-body-md text-dark-on-surface-variant hover:text-accent transition-colors"
            >
              شرایط ارسال VIP
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-dark-on-surface mb-gutter-xs">
              پشتیبانی و ارتباط
            </h3>
            <span className="font-body text-body-md text-dark-on-surface-variant">
              تماس: ۰۲۱-۸۸۴۴۱۲۹۰
            </span>
            <span className="font-body text-body-md text-dark-on-surface-variant">
              پشتیبانی: concierge@ateliervera.ir
            </span>
            <span className="font-body text-body-md text-dark-on-surface-variant">
              تهران، فرشته، بوتیک مرکزی ورا
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-dark-on-surface mb-gutter-xs">
              شبکه‌های اجتماعی
            </h3>
            <div className="flex items-center gap-gutter-sm">
              <a
                href="#site-footer"
                className="px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant text-label-md hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
              >
                Instagram
              </a>
              <a
                href="#site-footer"
                className="px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant text-label-md hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
              >
                Telegram
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-dark-on-surface-variant">
          <span className="font-label text-label-md">
            © ۲۰۲۶ ATELIER VÉRA — تمامی حقوق محفوظ است.
          </span>
          <button
            type="button"
            onClick={handleDownloadZip}
            disabled={downloading}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant text-dark-on-surface hover:border-accent hover:text-accent font-label text-label-md transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{downloading ? 'در حال آماده‌سازی...' : 'دانلود خروجی سایت (ZIP)'}</span>
          </button>
        </div>
      </footer>
    </>
  );
}
