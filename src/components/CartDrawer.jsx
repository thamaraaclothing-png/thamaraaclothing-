import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/sarees';

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    subtotal,
    couponDiscount,
    shippingFee,
    grandTotal,
    updateCartQuantity,
    removeFromCart,
    appliedCoupon,
  } = useStore();
  const navigate = useNavigate();

  const freeShippingThreshold = 12000;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#2B0910]/55 backdrop-blur-[2px] z-[80]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 290 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#FAF7F2] z-[90] flex flex-col shadow-2xl border-l border-[#E2D8C8]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E2D8C8] flex items-center justify-between bg-[#F4EFE6]">
              <div>
                <h2 className="font-display text-2xl text-[#2A1719] tracking-wide">
                  Shopping Bag
                </h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9D7A39]">
                  {cart.reduce((s, i) => s + i.quantity, 0)} curated piece
                  {cart.reduce((s, i) => s + i.quantity, 0) === 1 ? '' : 's'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-2 text-[#2A1719] hover:text-[#5E1624] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free shipping meter */}
            {cart.length > 0 && (
              <div className="px-6 py-3.5 bg-[#FAF7F2] border-b border-[#EAE1D3]">
                <p className="text-xs text-[#4D3B38] mb-2">
                  {remaining === 0 ? (
                    <span className="text-[#5E1624] font-medium">
                      You have unlocked complimentary insured express shipping.
                    </span>
                  ) : (
                    <>
                      Add <strong className="text-[#5E1624]">{formatPrice(remaining)}</strong> more
                      for complimentary express shipping.
                    </>
                  )}
                </p>
                <div className="h-1 bg-[#EAE1D3] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full bg-gradient-to-r from-[#5E1624] to-[#C5A059]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full border border-[#C5A059]/45 bg-[#F4EFE6] flex items-center justify-center text-[#5E1624] mb-4">
                    <ShoppingBag className="w-7 h-7" strokeWidth={1.4} />
                  </div>
                  <h3 className="font-display text-2xl text-[#2A1719]">Your bag is empty</h3>
                  <p className="text-sm text-[#6B5B58] mt-2 max-w-xs">
                    Explore our heirloom Kanchipuram, Banarasi, and couture organza edits.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/shop');
                    }}
                    className="mt-6 px-7 py-3 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] hover:bg-[#420D18] transition-colors cursor-pointer"
                  >
                    Explore Sarees
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 pb-5 border-b border-[#EAE1D3] last:border-b-0"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="w-20 aspect-[3/4] bg-[#EAE1D3] overflow-hidden shrink-0 border border-[#E2D8C8]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="font-display text-[17px] leading-snug text-[#2A1719] hover:text-[#5E1624] line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#9A887E] hover:text-[#5E1624] p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#7D6C66] uppercase tracking-[0.12em] mt-1">
                        Shade: {item.color}
                      </p>

                      <div className="mt-auto pt-3 flex items-center justify-between">
                        <div className="flex items-center border border-[#D8CBB8] bg-[#FAF7F2]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#2A1719] hover:bg-[#EAE1D3] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#2A1719] hover:bg-[#EAE1D3] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-semibold text-[#5E1624]">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                          {item.originalPrice > item.price && (
                            <p className="text-[11px] text-[#9A887E] line-through">
                              {formatPrice(item.originalPrice * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer totals */}
            {cart.length > 0 && (
              <div className="p-6 bg-[#F4EFE6] border-t border-[#E2D8C8] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5A4844]">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {appliedCoupon && couponDiscount > 0 && (
                    <div className="flex justify-between text-[#5E1624]">
                      <span>Coupon ({appliedCoupon.code})</span>
                      <span>−{formatPrice(couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5A4844]">
                    <span>Express Shipping</span>
                    <span>{shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}</span>
                  </div>
                  <div className="pt-2.5 mt-2 border-t border-[#D8CBB8] flex justify-between items-baseline">
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#2A1719]">
                      Estimated Total
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#5E1624]">
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/checkout');
                    }}
                    className="w-full py-3.5 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/cart');
                    }}
                    className="w-full py-3 bg-transparent border border-[#5E1624]/40 hover:border-[#5E1624] text-[#5E1624] text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors cursor-pointer"
                  >
                    View Full Bag &amp; Apply Coupon
                  </button>
                </div>

                <p className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#7D6C66]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9D7A39]" />
                  <span>Silk Mark Certified &middot; Heirloom Muslin Packaging</span>
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
