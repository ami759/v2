import { useEffect, useMemo, useState } from 'react';
import {
  PRODUCTS,
  type CartItem,
  type FeaturedTab,
  type JacketCategory,
  type JacketSize,
  type Product,
} from './data/products';
import { Header } from './components/Header';
import { HeroRackShowroom } from './components/HeroRackShowroom';
import { CollectionSection } from './components/CollectionSection';
import { FeaturedSection } from './components/FeaturedSection';
import { BrandExperienceSection } from './components/BrandExperienceSection';
import { NewsletterAndFooter } from './components/NewsletterAndFooter';
import { InspectionModal } from './components/InspectionModal';
import { CartDrawer, type CheckoutPayload } from './components/CartDrawer';
import {
  AccountPanelModal,
  type AccountTab,
  type OrderRecord,
  type UserProfile,
} from './components/AccountPanelModal';
import {
  MobileNavDrawer,
  SearchModal,
  WishlistDrawer,
} from './components/UtilityModals';

const CART_STORAGE_KEY = 'atelier_vera_cart';
const WISHLIST_STORAGE_KEY = 'atelier_vera_wishlist';
const ORDERS_STORAGE_KEY = 'atelier_vera_orders';
const PROFILE_STORAGE_KEY = 'atelier_vera_profile';

const DEFAULT_PROFILE: UserProfile = {
  fullName: 'عضو ویژه آتلیه ورا',
  phone: '09120000000',
  email: 'client@ateliervera.ir',
  city: 'تهران',
  address: 'فرشته، خیابان مریم شرقی، پلاک ۱۸',
  postalCode: '1966800000',
  preferredSize: 'M',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<JacketCategory>('all');
  const [collectionView, setCollectionView] = useState<'grid' | 'rack'>('grid');
  const [activeFeaturedTab, setActiveFeaturedTab] =
    useState<FeaturedTab>('newest');

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(ORDERS_STORAGE_KEY, [])
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    readStorage<UserProfile>(PROFILE_STORAGE_KEY, DEFAULT_PROFILE)
  );

  const [couponDiscount, setCouponDiscount] = useState(0);
  const [inspectedProductId, setInspectedProductId] = useState<string | null>(
    null
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountTab, setAccountTab] = useState<AccountTab>('profile');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
  }, [profile]);

  const inspectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === inspectedProductId) ?? null,
    [inspectedProductId]
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const addItemToCart = (product: Product, size: JacketSize) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.id === product.id && i.size === size
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          faName: product.faName,
          price: product.price,
          image: product.image,
          size,
          qty: 1,
        },
      ];
    });
  };

  const handleQuickAdd = (id: string) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    addItemToCart(product, profile.preferredSize || 'M');
    setWishlistOpen(false);
    setAccountOpen(false);
    setCartOpen(true);
  };

  const handleModalAddToCart = (product: Product, size: JacketSize) => {
    addItemToCart(product, size);
    setInspectedProductId(null);
    setCartOpen(true);
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleChangeItemSize = (index: number, newSize: JacketSize) => {
    setCart((prev) => {
      const target = prev[index];
      if (!target || target.size === newSize) return prev;
      const existingSameSizeIdx = prev.findIndex(
        (item, idx) =>
          idx !== index && item.id === target.id && item.size === newSize
      );
      if (existingSameSizeIdx > -1) {
        return prev
          .map((item, idx) =>
            idx === existingSameSizeIdx
              ? { ...item, qty: item.qty + target.qty }
              : item
          )
          .filter((_, idx) => idx !== index);
      }
      return prev.map((item, idx) =>
        idx === index ? { ...item, size: newSize } : item
      );
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleApplyCoupon = (code: string) => {
    if (code.trim().toUpperCase() === 'VERA10') {
      setCouponDiscount(0.1);
      return true;
    }
    return false;
  };

  const handleSubmitOrder = (payload: CheckoutPayload): OrderRecord => {
    const newOrder: OrderRecord = {
      id: String(Math.floor(1000 + Math.random() * 9000)),
      date: new Date().toLocaleDateString('fa-IR'),
      itemsCount: totalCartCount,
      total: payload.finalTotal,
      status: 'ثبت شده — در حال آماده‌سازی',
      paymentMethod: payload.paymentMethod,
      recipientName: payload.recipientName,
      address: payload.address,
      giftWrap: payload.giftWrap,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        faName: item.faName,
        size: item.size,
        qty: item.qty,
        price: item.price,
        image: item.image,
      })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCouponDiscount(0);
    return newOrder;
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectFilterAndScroll = (filter: JacketCategory) => {
    setActiveFilter(filter);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onSelectFilterAndScroll={handleSelectFilterAndScroll}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => {
          setAccountTab('profile');
          setAccountOpen(true);
        }}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      <main className="flex-1">
        <HeroRackShowroom
          onInspectJacket={(id) => setInspectedProductId(id)}
        />

        <CollectionSection
          activeFilter={activeFilter}
          collectionView={collectionView}
          wishlistIds={wishlistIds}
          onFilterChange={setActiveFilter}
          onViewChange={setCollectionView}
          onInspectJacket={(id) => setInspectedProductId(id)}
          onQuickAdd={handleQuickAdd}
          onToggleWishlist={handleToggleWishlist}
        />

        <FeaturedSection
          activeTab={activeFeaturedTab}
          onTabChange={setActiveFeaturedTab}
          onInspectJacket={(id) => setInspectedProductId(id)}
        />

        <BrandExperienceSection />
      </main>

      <NewsletterAndFooter />

      <InspectionModal
        product={inspectedProduct}
        isWishlisted={
          inspectedProduct ? wishlistIds.includes(inspectedProduct.id) : false
        }
        onClose={() => setInspectedProductId(null)}
        onAddToCart={handleModalAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        couponDiscount={couponDiscount}
        profile={profile}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onChangeItemSize={handleChangeItemSize}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => {
          setCart([]);
          setCouponDiscount(0);
        }}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => setCouponDiscount(0)}
        onSubmitOrder={handleSubmitOrder}
        onOpenOrdersInAccount={() => {
          setAccountTab('orders');
          setAccountOpen(true);
        }}
      />

      <MobileNavDrawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onOpenAccount={() => {
          setAccountTab('profile');
          setAccountOpen(true);
        }}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(id) => setInspectedProductId(id)}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onInspect={(id) => setInspectedProductId(id)}
        onRemove={handleToggleWishlist}
        onQuickAdd={handleQuickAdd}
      />

      <AccountPanelModal
        open={accountOpen}
        initialTab={accountTab}
        profile={profile}
        orders={orders}
        wishlistProducts={wishlistProducts}
        onClose={() => setAccountOpen(false)}
        onSaveProfile={setProfile}
        onInspectProduct={(id) => setInspectedProductId(id)}
        onQuickAdd={handleQuickAdd}
        onRemoveWishlist={handleToggleWishlist}
      />
    </div>
  );
}
