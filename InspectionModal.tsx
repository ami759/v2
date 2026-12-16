import { useEffect, useRef, useState } from 'react';
import {
  Heart,
  Rotate3d,
  ShoppingCart,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  formatPrice,
  type JacketSize,
  type Product,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface InspectionModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: JacketSize) => void;
  onToggleWishlist: (id: string) => void;
}

const SIZES: JacketSize[] = ['S', 'M', 'L', 'XL'];

export function InspectionModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: InspectionModalProps) {
  const [selectedSize, setSelectedSize] = useState<JacketSize>('M');
  const [zoomed, setZoomed] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0 });
  const originRotRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setZoomed(false);
    setRotation({ x: 0, y: 0 });
    setSelectedSize('M');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    originRotRef.current = { ...rotation };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const rotY = Math.max(-45, Math.min(45, originRotRef.current.y + dx * 0.35));
    const rotX = Math.max(-18, Math.min(18, originRotRef.current.x - dy * 0.2));
    setRotation({ x: rotX, y: rotY });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface-dim/85 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant shadow-2xl overflow-hidden my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left/Top: Interactive 3D Turnaround Stage */}
          <div className="lg:col-span-6 bg-dark-surface-container-lowest p-gutter-xl flex flex-col items-center justify-between gap-gutter-md relative">
            <div className="w-full flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                SKU: {product.id}
              </span>
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={
                    isWishlisted
                      ? 'حذف از علاقه‌مندی‌ها'
                      : 'افزودن به علاقه‌مندی‌ها'
                  }
                  className="w-9 h-9 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isWishlisted ? 'fill-accent text-accent' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant text-label-md hover:bg-dark-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
                >
                  {zoomed ? (
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{zoomed ? 'نمای استاندارد' : 'بزرگنمایی'}</span>
                </button>
              </div>
            </div>

            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`jacket-3d-stage w-full h-80 lg:h-96 flex items-center justify-center select-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <div
                className="jacket-3d-card relative w-64 h-80 rounded-md overflow-hidden shadow-2xl border border-dark-outline-variant/40 bg-light-surface-container"
                style={{
                  transform: `rotateY(${rotation.y}deg) rotateX(${rotation.x}deg) scale(${
                    isDragging ? 1.03 : 1
                  })`,
                }}
              >
                <ResilientImage
                  src={product.image}
                  alt={product.name}
                  fallbackTitle={product.name}
                  fallbackColorHex={product.colorHex}
                  className="w-full h-full object-contain p-2 transition-transform duration-300 pointer-events-none"
                  style={{ transform: zoomed ? 'scale(1.35)' : 'scale(1)' }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between w-full text-dark-on-surface-variant">
              <div className="flex items-center gap-gutter-sm">
                <Rotate3d className="w-4 h-4 text-accent" aria-hidden="true" />
                <span className="font-label text-label-md">
                  برای چرخش زاویه سه‌بعدی روی تصویر بکشید
                </span>
              </div>
              {(rotation.x !== 0 || rotation.y !== 0) && (
                <button
                  type="button"
                  onClick={() => setRotation({ x: 0, y: 0 })}
                  className="font-label text-label-sm text-accent hover:underline cursor-pointer"
                >
                  بازنشانی زاویه
                </button>
              )}
            </div>
          </div>

          {/* Right/Bottom: Product Details, Size & Add to Cart */}
          <div className="lg:col-span-6 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <div>
                  <span className="font-label text-label-md text-accent">
                    {product.brand} · {product.colorName}
                  </span>
                  <h2
                    id="modal-title"
                    className="font-display text-headline-lg-mobile lg:text-headline-md text-dark-on-surface mt-gutter-xs"
                  >
                    {product.name}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-xs">
                    {product.faName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="بازگشت به رگال"
                  className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <span className="font-mono text-headline-md text-dark-primary tabular-nums">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-body-md text-dark-on-surface-variant line-through tabular-nums">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-success text-on-success font-label text-label-sm">
                  موجود در انبار
                </span>
              </div>

              <p className="font-body text-body-md text-dark-on-surface-variant">
                {product.desc}
              </p>

              {/* Fabric & Specs */}
              <div className="p-gutter-md rounded bg-dark-surface-container-low border border-dark-outline-variant/50 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-on-surface">
                  مشخصات فنی و متریال:
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  {product.specs}
                </span>
              </div>

              {/* Size Selector */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-on-surface">
                  انتخاب سایز:
                </span>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                      className={`px-gutter-md py-gutter-xs rounded-full font-mono text-mono-md transition-colors cursor-pointer ${
                        selectedSize === size
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'border border-dark-outline-variant hover:border-accent text-dark-on-surface'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-gutter-sm pt-gutter-md border-t border-dark-outline-variant">
              <button
                type="button"
                onClick={() => onAddToCart(product, selectedSize)}
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                <span>افزودن به سبد خرید</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-lg py-gutter-md rounded-full border border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container-high font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                بازگشت به رگال
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
