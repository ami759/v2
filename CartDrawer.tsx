import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  formatPrice,
  type CartItem,
  type JacketSize,
} from '../data/products';
import { ResilientImage } from './ResilientImage';
import type { OrderRecord, UserProfile } from './AccountPanelModal';

export interface CheckoutPayload {
  recipientName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: string;
  giftWrap: boolean;
  finalTotal: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  couponDiscount: number;
  profile: UserProfile;
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onChangeItemSize: (index: number, size: JacketSize) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  onSubmitOrder: (payload: CheckoutPayload) => OrderRecord;
  onOpenOrdersInAccount: () => void;
}

const SIZES: JacketSize[] = ['S', 'M', 'L', 'XL'];

export function CartDrawer({
  open,
  items,
  couponDiscount,
  profile,
  onClose,
  onUpdateQty,
  onChangeItemSize,
  onRemoveItem,
  onClearCart,
  onApplyCoupon,
  onRemoveCoupon,
  onSubmitOrder,
  onOpenOrdersInAccount,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [giftWrap, setGiftWrap] = useState(true);

  const [recipientName, setRecipientName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [postalCode, setPostalCode] = useState(profile.postalCode);
  const [paymentMethod, setPaymentMethod] = useState<
    'پرداخت آنلاین امن' | 'پرداخت در محل VIP'
  >('پرداخت آنلاین امن');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    null
  );

  useEffect(() => {
    if (open) {
      if (items.length > 0 && step === 'confirmed') {
        setStep('cart');
      }
      setRecipientName(profile.fullName);
      setPhone(profile.phone);
      setAddress(profile.address);
      setPostalCode(profile.postalCode);
    } else {
      setStep('cart');
      setConfirmedOrder(null);
      setCouponFeedback(null);
    }
  }, [open, profile]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountAmount = Math.round(subtotal * couponDiscount);
  const finalTotal = Math.max(0, subtotal - discountAmount);
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);

  const handleCouponClick = () => {
    const ok = onApplyCoupon(couponInput);
    if (ok) {
      setCouponFeedback('کد تخفیف ۱۰٪ (VERA10) اعمال شد.');
      setCouponInput('');
    } else {
      setCouponFeedback('کد تخفیف نامعتبر است. کد نمونه: VERA10');
    }
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const order = onSubmitOrder({
      recipientName: recipientName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      giftWrap,
      finalTotal,
    });
    setConfirmedOrder(order);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-surface-dim/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="h-full w-full max-w-lg bg-light-surface-container-lowest text-light-on-surface border-r border-light-outline-variant shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <header className="px-gutter-lg py-gutter-md bg-dark-surface text-dark-on-surface flex items-center justify-between gap-gutter-sm border-b border-dark-outline-variant/50">
          <div className="flex items-center gap-gutter-sm">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="بازگشت به سبد خرید"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <ShoppingBag className="w-5 h-5 text-accent" aria-hidden="true" />
            <div>
              <h2
                id="cart-drawer-title"
                className="font-headline text-title-md text-dark-on-surface"
              >
                {step === 'cart' && 'سبد خرید شما'}
                {step === 'checkout' && 'تکمیل اطلاعات ارسال'}
                {step === 'confirmed' && 'رسید ثبت سفارش'}
              </h2>
              {step === 'cart' && items.length > 0 && (
                <span className="font-mono text-label-sm text-dark-on-surface-variant tabular-nums">
                  {totalCount.toLocaleString('fa-IR')} محصول انتخاب شده
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-gutter-xs">
            {step === 'cart' && items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="px-gutter-sm py-1 rounded-full font-label text-label-sm text-dark-on-surface-variant hover:text-accent transition-colors cursor-pointer"
              >
                خالی کردن
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن سبد خرید"
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* STEP 1: CART ITEMS */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="px-gutter-lg py-gutter-sm bg-light-surface-container border-b border-light-outline-variant flex items-center gap-gutter-sm text-light-on-surface-variant">
                <Truck
                  className="w-4 h-4 text-light-secondary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-label-md">
                  ارسال بیمه‌شده و بسته‌بندی اختصاصی آتلیه ورا به‌صورت رایگان فعال است.
                </span>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-gutter-md py-gutter-xl">
                  <div className="w-16 h-16 rounded-full bg-light-surface-container border border-light-outline-variant flex items-center justify-center text-light-secondary">
                    <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-gutter-xs max-w-xs">
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      سبد خرید شما خالی است
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      کاپشن مورد نظر خود را از رگال سه‌بعدی یا کلکسیون انتخاب کنید تا اینجا نمایش داده شود.
                    </p>
                  </div>
                  <a
                    href="#collection"
                    onClick={onClose}
                    className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-md transition-colors"
                  >
                    مشاهده کلکسیون کاپشن‌ها
                  </a>
                </div>
              ) : (
                <>
                  {items.map((item, idx) => {
                    const catalogItem = PRODUCTS.find((p) => p.id === item.id);
                    return (
                      <div
                        key={`${item.id}-${item.size}`}
                        className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface flex gap-gutter-md"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          fallbackTitle={item.name}
                          fallbackColorHex={catalogItem?.colorHex}
                          className="w-20 h-24 object-contain rounded bg-light-surface-container p-1 shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between gap-gutter-sm">
                          <div className="flex items-start justify-between gap-gutter-sm">
                            <div className="min-w-0">
                              <span className="block font-mono text-label-sm text-light-secondary">
                                {catalogItem?.brand || item.id}
                                {catalogItem ? ` · ${catalogItem.colorName}` : ''}
                              </span>
                              <h3 className="font-display text-title-md text-light-on-surface truncate">
                                {item.name}
                              </h3>
                              <p className="font-body text-label-md text-light-on-surface-variant truncate">
                                {item.faName}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(idx)}
                              aria-label="حذف از سبد"
                              className="p-1.5 rounded-full text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container transition-colors shrink-0 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          {/* Inline Size + Qty + Line Total */}
                          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/60">
                            <div className="flex items-center gap-1">
                              {SIZES.map((sz) => (
                                <button
                                  key={sz}
                                  type="button"
                                  onClick={() => onChangeItemSize(idx, sz)}
                                  className={`px-2 py-0.5 rounded font-mono text-label-sm transition-colors cursor-pointer ${
                                    item.size === sz
                                      ? 'bg-light-primary text-light-on-primary'
                                      : 'border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                                  }`}
                                >
                                  {sz}
                                </button>
                              ))}
                            </div>

                            <div className="flex items-center gap-gutter-sm">
                              <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(idx, -1)}
                                  aria-label="کاهش تعداد"
                                  className="w-7 h-7 flex items-center justify-center hover:bg-light-surface-container rounded-r-full cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                                <span className="px-2 font-mono text-label-md tabular-nums">
                                  {item.qty.toLocaleString('fa-IR')}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(idx, 1)}
                                  aria-label="افزایش تعداد"
                                  className="w-7 h-7 flex items-center justify-center hover:bg-light-surface-container rounded-l-full cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>

                              <span className="font-mono text-label-lg text-light-primary tabular-nums">
                                {formatPrice(item.price * item.qty)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Complimentary Atelier Gift Wrap Toggle */}
                  <label className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-gutter-md cursor-pointer">
                    <div className="flex items-center gap-gutter-sm">
                      <Gift
                        className="w-5 h-5 text-light-secondary shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block font-label text-label-lg text-light-on-surface">
                          بسته‌بندی هدیه آتلیه ورا
                        </span>
                        <span className="block font-body text-label-md text-light-on-surface-variant">
                          جعبه اختصاصی مخملی همراه با کارت یادداشت (رایگان)
                        </span>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="w-4 h-4 accent-light-primary rounded"
                    />
                  </label>
                </>
              )}
            </div>

            {items.length > 0 && (
              <footer className="p-gutter-lg bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-gutter-md">
                {/* Coupon Box */}
                <div className="flex flex-col gap-gutter-xs">
                  {couponDiscount > 0 ? (
                    <div className="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-success/10 border border-success/30 text-success">
                      <span className="font-label text-label-md">
                        کد تخفیف VERA10 (۱۰٪) فعال شد
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onRemoveCoupon();
                          setCouponFeedback(null);
                        }}
                        className="font-label text-label-sm underline cursor-pointer"
                      >
                        حذف
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-gutter-sm">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="کد تخفیف (VERA10)"
                        aria-label="کد تخفیف"
                        className="flex-1 px-gutter-md py-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-primary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleCouponClick}
                        className="px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary hover:opacity-90 font-label text-label-md transition-opacity whitespace-nowrap cursor-pointer"
                      >
                        اعمال
                      </button>
                    </div>
                  )}
                  {couponFeedback && couponDiscount === 0 && (
                    <span className="font-label text-label-sm text-light-secondary px-2">
                      {couponFeedback}
                    </span>
                  )}
                </div>

                {/* Totals */}
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant/60">
                  <div className="flex items-center justify-between text-light-on-surface-variant">
                    <span className="font-body text-body-md">جمع کل کالاها:</span>
                    <span className="font-mono text-mono-md tabular-nums">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-light-on-surface-variant">
                    <span className="font-body text-body-md">ارسال VIP آتلیه:</span>
                    <span className="font-mono text-mono-md text-success tabular-nums">
                      رایگان
                    </span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex items-center justify-between text-success">
                      <span className="font-body text-body-md">تخفیف (۱۰٪):</span>
                      <span className="font-mono text-mono-md tabular-nums">
                        −{formatPrice(discountAmount)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-gutter-xs">
                    <span className="font-headline text-title-md text-light-on-surface">
                      مبلغ قابل پرداخت:
                    </span>
                    <span className="font-mono text-headline-sm text-light-primary tabular-nums">
                      {formatPrice(finalTotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors cursor-pointer"
                >
                  ادامه جهت ثبت سفارش
                </button>
              </footer>
            )}
          </>
        )}

        {/* STEP 2: SHIPPING & ORDER SUBMISSION */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 overflow-y-auto p-gutter-lg flex flex-col justify-between gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-md">
              <div className="p-gutter-md rounded-md bg-light-surface-container border border-light-outline-variant flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  مجموع {totalCount.toLocaleString('fa-IR')} محصول
                </span>
                <span className="font-mono text-title-md text-light-primary tabular-nums">
                  {formatPrice(finalTotal)}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-md text-light-on-surface">
                  مشخصات تحویل‌گیرنده
                </h3>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    نام و نام خانوادگی
                  </span>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="نام کامل تحویل‌گیرنده"
                    className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      شماره موبایل
                    </span>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09120000000"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-mono text-body-md text-left focus:border-light-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      کد پستی
                    </span>
                    <input
                      type="text"
                      required
                      dir="ltr"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="1966800000"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-mono text-body-md text-left focus:border-light-primary focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    نشانی دقیق ارسال
                  </span>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="شهر، خیابان، پلاک، واحد"
                    className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-light-primary focus:outline-none resize-none"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <h3 className="font-headline text-title-md text-light-on-surface">
                  روش تسویه سفارش
                </h3>
                <div className="grid grid-cols-1 gap-gutter-xs">
                  {(
                    [
                      {
                        id: 'پرداخت آنلاین امن',
                        desc: 'پرداخت از طریق شبکه بانکی شتاب همراه با ضمانت اصالت',
                      },
                      {
                        id: 'پرداخت در محل VIP',
                        desc: 'تسویه هنگام تحویل حضوری توسط سفیر اختصاصی آتلیه',
                      },
                    ] as const
                  ).map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-gutter-md rounded-md border text-right transition-colors cursor-pointer ${
                        paymentMethod === method.id
                          ? 'border-light-primary bg-light-surface-container'
                          : 'border-light-outline-variant bg-light-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span className="block font-headline text-label-lg text-light-on-surface">
                        {method.id}
                      </span>
                      <span className="block font-body text-label-md text-light-on-surface-variant mt-0.5">
                        {method.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-center gap-gutter-xs text-light-on-surface-variant">
                <ShieldCheck className="w-4 h-4 text-success" aria-hidden="true" />
                <span className="font-label text-label-sm">
                  ضمانت بازگشت ۷ روزه و اصالت کالا
                </span>
              </div>
              <button
                type="submit"
                className="w-full py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors cursor-pointer"
              >
                ثبت نهایی سفارش ({formatPrice(finalTotal)})
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMATION */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-lg">
            <div className="w-16 h-16 rounded-full bg-success/15 text-success flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-md text-light-secondary">
                ORDER #{confirmedOrder.id} CONFIRMED
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                سفارش شما با موفقیت ثبت شد
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
                سفارش شما به نام {confirmedOrder.recipientName} برای آماده‌سازی و بسته‌بندی اختصاصی به آتلیه ارسال شد.
              </p>
            </div>

            <div className="w-full p-gutter-md rounded-md bg-light-surface-container border border-light-outline-variant flex flex-col gap-gutter-xs text-right">
              <div className="flex items-center justify-between">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  شماره سفارش:
                </span>
                <span className="font-mono text-label-lg text-light-on-surface tabular-nums">
                  #{confirmedOrder.id}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  روش تسویه:
                </span>
                <span className="font-body text-label-md text-light-on-surface">
                  {confirmedOrder.paymentMethod}
                </span>
              </div>
              <div className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant/60">
                <span className="font-headline text-label-lg text-light-on-surface">
                  مبلغ نهایی:
                </span>
                <span className="font-mono text-title-md text-light-primary tabular-nums">
                  {formatPrice(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div className="w-full flex flex-col sm:flex-row gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOrdersInAccount();
                }}
                className="flex-1 py-gutter-sm px-gutter-md rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-md transition-colors cursor-pointer"
              >
                پیگیری در پنل کاربری
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-gutter-sm px-gutter-md rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-label text-label-md transition-colors cursor-pointer"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
