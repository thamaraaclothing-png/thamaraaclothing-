import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { COUPONS, PRODUCTS } from '../data/sarees';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: 'thmaraa_cart_v1',
  wishlist: 'thmaraa_wishlist_v1',
  coupon: 'thmaraa_coupon_v1',
  user: 'thmaraa_user_v1',
  orders: 'thmaraa_orders_v1',
};

const readStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [appliedCoupon, setAppliedCoupon] = useState(() => readStorage(STORAGE_KEYS.coupon, null));
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.user, null));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, []));

  // UI overlays
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Persistence
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.coupon, JSON.stringify(appliedCoupon));
    } catch {}
  }, [appliedCoupon]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  // Toast notifications
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // Cart operations
  const addToCart = (product, quantity = 1, selectedColor = null, openDrawer = true) => {
    const colorName = selectedColor || product.colors?.[0]?.name || product.color;
    const itemKey = `${product.id}__${colorName}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          id: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images[0],
          color: colorName,
          quantity,
        },
      ];
    });

    showToast(`Added "${product.name}" to your bag`);
    if (openDrawer) setCartOpen(true);
  };

  const removeFromCart = (itemKey) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
    showToast('Item removed from bag', 'info');
  };

  const updateCartQuantity = (itemKey, deltaOrExact, exact = false) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.key !== itemKey) return item;
          const nextQty = exact ? deltaOrExact : item.quantity + deltaOrExact;
          return nextQty > 0 ? { ...item, quantity: Math.min(nextQty, 10) } : null;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Wishlist operations
  const toggleWishlist = (product) => {
    const exists = wishlist.includes(product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((id) => id !== product.id));
      showToast('Removed from your wishlist', 'info');
    } else {
      setWishlist((prev) => [...prev, product.id]);
      showToast(`Saved "${product.name}" to wishlist`);
    }
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  // Totals & coupons
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const originalSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0),
    [cart]
  );

  const productSavings = Math.max(0, originalSubtotal - subtotal);

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (subtotal < appliedCoupon.minOrder) return 0;
    if (appliedCoupon.discountType === 'percent') {
      return Math.round((subtotal * appliedCoupon.value) / 100);
    }
    return Math.min(appliedCoupon.value, subtotal);
  }, [appliedCoupon, subtotal]);

  const shippingFee = subtotal === 0 ? 0 : subtotal >= 12000 ? 0 : 299;
  const grandTotal = Math.max(0, subtotal - couponDiscount + shippingFee);

  const applyCoupon = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) return { ok: false, message: 'Please enter a privilege code.' };
    const found = COUPONS.find((c) => c.code === code);
    if (!found) {
      return { ok: false, message: 'Invalid code. Try THAMARAA15, ROYAL2500, or FIRSTDRAPE.' };
    }
    if (subtotal < found.minOrder) {
      return {
        ok: false,
        message: `Add ₹${(found.minOrder - subtotal).toLocaleString('en-IN')} more to unlock ${found.code}.`,
      };
    }
    setAppliedCoupon(found);
    showToast(`Privilege code ${found.code} applied`);
    return { ok: true, message: `${found.code} applied — ${found.label}` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  // Auth demo (localStorage only)
  const loginDemo = (email, name) => {
    const profile = {
      name: name || email.split('@')[0].replace(/[._-]/g, ' '),
      email,
      memberSince: 'December 2026',
      tier: 'Privé Member',
    };
    setUser(profile);
    showToast(`Welcome back, ${profile.name}`);
    return profile;
  };

  const registerDemo = (name, email, phone) => {
    const profile = {
      name,
      email,
      phone,
      memberSince: 'December 2026',
      tier: 'Privé Member',
    };
    setUser(profile);
    showToast(`Welcome to THAMARAA, ${profile.name}`);
    return profile;
  };

  const logoutDemo = () => {
    setUser(null);
    showToast('You have signed out', 'info');
  };

  // Checkout order demo
  const placeOrder = (shippingDetails, paymentMethod) => {
    const orderId = `THM-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      items: cart,
      subtotal,
      couponCode: appliedCoupon?.code || null,
      couponDiscount,
      shippingFee,
      total: grandTotal,
      shippingDetails,
      paymentMethod,
      status: 'Confirmed — Preparing for Dispatch',
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        wishlist,
        wishlistProducts,
        subtotal,
        originalSubtotal,
        productSavings,
        appliedCoupon,
        couponDiscount,
        shippingFee,
        grandTotal,
        user,
        orders,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        showToast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyCoupon,
        removeCoupon,
        loginDemo,
        registerDemo,
        logoutDemo,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
