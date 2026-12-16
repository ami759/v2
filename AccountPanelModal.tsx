import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Heart,
  MapPin,
  PackageCheck,
  Ruler,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import {
  formatPrice,
  type JacketSize,
  type Product,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

export interface UserProfile {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  postalCode: string;
  preferredSize: JacketSize;
}

export interface OrderItemSummary {
  id: string;
  name: string;
  faName: string;
  size: JacketSize;
  qty: number;
  price: number;
  image: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  itemsCount: number;
  total: number;
  status: string;
  paymentMethod?: string;
  recipientName?: string;
  address?: string;
  giftWrap?: boolean;
  items?: OrderItemSummary[];
}

export type AccountTab = 'profile' | 'orders' | 'preferences';

interface AccountPanelModalProps {
  open: boolean;
  initialTab?: AccountTab;
  profile: UserProfile;
  orders: OrderRecord[];
  wishlistProducts: Product[];
  onClose: () => void;
  onSaveProfile: (profile: UserProfile) => void;
  onInspectProduct: (id: string) => void;
  onQuickAdd: (id: string) => void;
  onRemoveWishlist: (id: string) => void;
}

const SIZES: JacketSize[] = ['S', 'M', 'L', 'XL'];

export function AccountPanelModal({
  open,
  initialTab = 'profile',
  profile,
  orders,
  wishlistProducts,
  onClose,
  onSaveProfile,
  onInspectProduct,
  onQuickAdd,
  onRemoveWishlist,
}: AccountPanelModalProps) {
  const [activeTab, setActiveTab] = useState<AccountTab>(initialTab);
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
      setDraft(profile);
      setSavedNotice(false);
    }
  }, [open, initialTab, profile]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface-dim/85 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-panel-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden my-auto">
        {/* Top Dark Atelier Member Banner */}
        <div className="bg-dark-surface text-dark-on-surface p-gutter-lg lg:p-gutter-xl border-b border-dark-outline-variant/60">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full border border-accent bg-dark-primary-container text-accent flex items-center justify-center shrink-0">
                <User className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-accent tracking-widest uppercase">
                  ATELIER VÉRA · PRIVATE CLIENT
                </span>
                <h2
                  id="account-panel-title"
                  className="font-headline text-headline-md text-dark-on-surface"
                >
                  {profile.fullName || 'مهمان آتلیه ورا'}
                </h2>
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  {profile.city} · سایز منتخب: {profile.preferredSize}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پنل کاربری"
              className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Member Summary Strip */}
          <div className="grid grid-cols-3 gap-gutter-md mt-gutter-lg pt-gutter-md border-t border-dark-outline-variant/40">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                سفارش‌های ثبت‌شده
              </span>
              <span className="font-mono text-headline-sm text-dark-primary tabular-nums mt-0.5">
                {orders.length.toLocaleString('fa-IR')}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                علاقه‌مندی‌ها
              </span>
              <span className="font-mono text-headline-sm text-dark-primary tabular-nums mt-0.5">
                {wishlistProducts.length.toLocaleString('fa-IR')}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                مجموع خرید
              </span>
              <span className="font-mono text-title-md text-accent tabular-nums mt-1 truncate">
                {totalSpent > 0 ? formatPrice(totalSpent) : '۰ تومان'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs + Content Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
          {/* Sidebar Navigation */}
          <nav
            aria-label="بخش‌های پنل کاربری"
            className="md:col-span-4 bg-light-surface-container-low border-b md:border-b-0 md:border-l border-light-outline-variant p-gutter-md flex md:flex-col gap-gutter-xs overflow-x-auto"
          >
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>مشخصات و نشانی ارسال</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-md font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <span className="flex items-center gap-gutter-sm">
                <PackageCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>تاریخچه سفارش‌ها</span>
              </span>
              {orders.length > 0 && (
                <span className="font-mono text-label-sm opacity-80 tabular-nums">
                  {orders.length.toLocaleString('fa-IR')}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('preferences')}
              className={`flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-md font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'preferences'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <span className="flex items-center gap-gutter-sm">
                <Heart className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>علاقه‌مندی و سایز</span>
              </span>
              {wishlistProducts.length > 0 && (
                <span className="font-mono text-label-sm opacity-80 tabular-nums">
                  {wishlistProducts.length.toLocaleString('fa-IR')}
                </span>
              )}
            </button>
          </nav>

          {/* Active Tab Content */}
          <div className="md:col-span-8 p-gutter-lg lg:p-gutter-xl max-h-[520px] overflow-y-auto">
            {activeTab === 'profile' && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                  <div>
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      اطلاعات فردی و نشانی تحویل VIP
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      این اطلاعات هنگام تکمیل سفارش در سبد خرید به صورت خودکار استفاده می‌شود.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      نام و نام خانوادگی
                    </span>
                    <input
                      type="text"
                      required
                      value={draft.fullName}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, fullName: e.target.value }))
                      }
                      placeholder="مثلاً سارا محمدی"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      شماره تماس
                    </span>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={draft.phone}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, phone: e.target.value }))
                      }
                      placeholder="09120000000"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-mono text-body-md text-left focus:border-light-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      ایمیل
                    </span>
                    <input
                      type="email"
                      dir="ltr"
                      value={draft.email}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, email: e.target.value }))
                      }
                      placeholder="name@example.com"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-mono text-body-md text-left focus:border-light-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      شهر
                    </span>
                    <input
                      type="text"
                      value={draft.city}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, city: e.target.value }))
                      }
                      placeholder="تهران"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    نشانی دقیق تحویل
                  </span>
                  <textarea
                    rows={2}
                    value={draft.address}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, address: e.target.value }))
                    }
                    placeholder="خیابان، کوچه، پلاک، واحد"
                    className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-light-primary focus:outline-none resize-none"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-end">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      کد پستی
                    </span>
                    <input
                      type="text"
                      dir="ltr"
                      value={draft.postalCode}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, postalCode: e.target.value }))
                      }
                      placeholder="1966800000"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-mono text-body-md text-left focus:border-light-primary focus:outline-none"
                    />
                  </label>

                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      سایز پیش‌فرض کاپشن
                    </span>
                    <div className="flex items-center gap-gutter-xs">
                      {SIZES.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() =>
                            setDraft((d) => ({ ...d, preferredSize: sz }))
                          }
                          aria-pressed={draft.preferredSize === sz}
                          className={`flex-1 py-gutter-sm rounded-md font-mono text-label-md transition-colors cursor-pointer ${
                            draft.preferredSize === sz
                              ? 'bg-light-primary text-light-on-primary'
                              : 'border border-light-outline-variant bg-light-surface hover:bg-light-surface-container'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                  {savedNotice ? (
                    <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-success">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>اطلاعات کاربری با موفقیت ذخیره شد.</span>
                    </span>
                  ) : (
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      ذخیره‌سازی امن در مرورگر شما
                    </span>
                  )}

                  <button
                    type="submit"
                    className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    ذخیره اطلاعات
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'orders' && (
              <div className="flex flex-col gap-gutter-md">
                <div className="pb-gutter-sm border-b border-light-outline-variant">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    سفارش‌های ثبت‌شده
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    وضعیت پیگیری و جزئیات هر سفارش در آتلیه ورا
                  </p>
                </div>

                {orders.length === 0 ? (
                  <div className="p-gutter-xl rounded-md bg-light-surface-container border border-light-outline-variant text-center flex flex-col items-center gap-gutter-md">
                    <PackageCheck
                      className="w-8 h-8 text-light-secondary"
                      aria-hidden="true"
                    />
                    <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
                      هنوز سفارشی ثبت نکرده‌اید. پس از انتخاب کاپشن از رگال سه‌بعدی و ثبت سفارش، رسید کامل در این بخش نمایش داده می‌شود.
                    </p>
                    <a
                      href="#collection"
                      onClick={onClose}
                      className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
                    >
                      مشاهده کلکسیون
                    </a>
                  </div>
                ) : (
                  <div className="flex flex-col gap-gutter-md">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface flex flex-col gap-gutter-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant/70">
                          <div className="flex items-center gap-gutter-sm">
                            <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                              سفارش #{order.id}
                            </span>
                            <span className="font-body text-label-md text-light-on-surface-variant tabular-nums">
                              {order.date} · {order.itemsCount} عدد
                            </span>
                          </div>
                          <span className="font-label text-label-md text-success">
                            {order.status}
                          </span>
                        </div>

                        {order.items && order.items.length > 0 && (
                          <div className="flex flex-col gap-gutter-xs">
                            {order.items.map((item, idx) => (
                              <div
                                key={`${order.id}-${item.id}-${idx}`}
                                className="flex items-center justify-between gap-gutter-sm text-body-md"
                              >
                                <div className="flex items-center gap-gutter-sm min-w-0">
                                  <ResilientImage
                                    src={item.image}
                                    alt={item.name}
                                    fallbackTitle={item.name}
                                    className="w-10 h-12 object-contain rounded bg-light-surface-container shrink-0"
                                  />
                                  <span className="font-display text-body-md text-light-on-surface truncate">
                                    {item.name}
                                  </span>
                                  <span className="font-mono text-label-sm text-light-on-surface-variant shrink-0">
                                    ({item.size} × {item.qty})
                                  </span>
                                </div>
                                <span className="font-mono text-label-md text-light-on-surface tabular-nums shrink-0">
                                  {formatPrice(item.price * item.qty)}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/60">
                          <div className="font-body text-label-md text-light-on-surface-variant">
                            {order.recipientName && (
                              <span>گیرنده: {order.recipientName}</span>
                            )}
                            {order.paymentMethod && (
                              <span> · {order.paymentMethod}</span>
                            )}
                            {order.giftWrap && <span> · بسته‌بندی هدیه</span>}
                          </div>
                          <span className="font-mono text-title-md text-light-primary tabular-nums">
                            {formatPrice(order.total)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="flex flex-col gap-gutter-md">
                <div className="p-gutter-md rounded-md bg-light-surface-container border border-light-outline-variant flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <Ruler
                      className="w-5 h-5 text-light-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-headline text-label-lg text-light-on-surface">
                        سایز منتخب شما: {profile.preferredSize}
                      </span>
                      <span className="block font-body text-label-md text-light-on-surface-variant">
                        هنگام افزودن سریع محصولات از این سایز استفاده می‌شود.
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="font-label text-label-md text-light-primary underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    تغییر سایز
                  </button>
                </div>

                <div className="pb-gutter-xs border-b border-light-outline-variant">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    کاپشن‌های ذخیره‌شده ({wishlistProducts.length.toLocaleString('fa-IR')})
                  </h3>
                </div>

                {wishlistProducts.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant text-center py-gutter-xl">
                    هنوز کاپشنی به علاقه‌مندی‌های خود اضافه نکرده‌اید.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    {wishlistProducts.map((p) => (
                      <div
                        key={p.id}
                        className="p-gutter-sm rounded-md border border-light-outline-variant bg-light-surface flex items-center gap-gutter-sm"
                      >
                        <ResilientImage
                          src={p.image}
                          alt={p.name}
                          fallbackTitle={p.name}
                          className="w-16 h-20 object-contain rounded bg-light-surface-container shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col gap-1">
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
                                onInspectProduct(p.id);
                              }}
                              className="font-label text-label-sm text-light-primary underline cursor-pointer"
                            >
                              بررسی
                            </button>
                            <button
                              type="button"
                              onClick={() => onQuickAdd(p.id)}
                              className="inline-flex items-center gap-1 font-label text-label-sm text-light-secondary hover:text-light-primary cursor-pointer"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>خرید</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveWishlist(p.id)}
                              className="mr-auto font-label text-label-sm text-light-error hover:underline cursor-pointer"
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
