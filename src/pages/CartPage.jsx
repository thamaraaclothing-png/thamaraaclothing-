import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Minus,
  Trash2,
  Tag,
  X,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COUPONS, formatPrice } from '../data/sarees';

export default function CartPage() {
  const {
    cart,
    subtotal,
    originalSubtotal,
    productSavings,
    appliedCoupon,
    couponDiscount,
    shippingFee,
    grandTotal,
    updateCartQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState(null);
  const navigate = useNavigate();

  const handleApplyCoupon = (e, codeOverride = null) => {
    if (e) e.preventDefault();
    const res = applyCoupon(codeOverride || couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-20 text-center bg-[#FAF7F2]">
        <div className="w-20 h-20 rounded-full border border-[#C5A059]/50 bg-[#F4EFE6] flex items-center justify-center text-[#5E1624] mb-6">
          <ShoppingBag className="w-8 h-8" strokeWidth={1.3} />
        </div>
        <h1 className="font-display text-4xl text-[#2A1719]">Your Shopping Bag is Empty</h1>
        <p className="text-sm sm:text-base text-[#6B5B58] mt-3 max-w-md font-light">
          Discover heirloom Kanchipuram silks, kadwa Banarasi weaves, and contemporary couture
          drapes crafted by master Indian artisans.
        </p>
        <Link
          to="/shop"
          className="mt-8 px-9 py-3.5 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-semibold transition-colors"
        >
          Explore the Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-10 pb-6 border-b border-[#E2D8C8]">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#9D7A39] font-semibold">
            Your Selection
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#2A1719] font-medium mt-1">
            Shopping Bag
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Items List */}
          <div className="lg:col-span-7 space-y-6">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-5 p-4 sm:p-5 bg-[#F4EFE6]/60 border border-[#E2D8C8]"
              >
                <Link
                  to={`/product/${item.slug}`}
                  className="w-24 sm:w-28 aspect-[3/4] shrink-0 overflow-hidden border border-[#E2D8C8] bg-[#EAE1D3]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#9D7A39] font-semibold">
                          {item.category}
                        </span>
                        <Link
                          to={`/product/${item.slug}`}
                          className="block font-display text-2xl text-[#2A1719] hover:text-[#5E1624] leading-tight mt-0.5"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#8E7D74] hover:text-[#5E1624] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6B5B58] mt-1.5">Shade: {item.color}</p>
                    <p className="text-[11px] text-[#8E7D74] mt-0.5">
                      Includes unstitched matching blouse fabric
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center border border-[#D8CBB8] bg-[#FAF7F2]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, -1)}
                        className="w-9 h-9 flex items-center justify-center hover:bg-[#EAE1D3] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, 1)}
                        className="w-9 h-9 flex items-center justify-center hover:bg-[#EAE1D3] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-display text-2xl font-semibold text-[#5E1624]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      {item.originalPrice > item.price && (
                        <p className="text-xs text-[#8E7D74] line-through">
                          {formatPrice(item.originalPrice * item.quantity)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5E1624] font-semibold hover:text-[#9D7A39]"
            >
              &larr; Continue Exploring Sarees
            </Link>
          </div>

          {/* Summary & Coupon Box */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 bg-[#F4EFE6] border border-[#E2D8C8] p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-3xl text-[#2A1719] pb-4 border-b border-[#D8CBB8]">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <div>
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#5E1624] font-semibold mb-3">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Privilege Coupon Code</span>
                </p>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between px-4 py-3 bg-[#FAF7F2] border border-[#C5A059] text-sm">
                    <div>
                      <p className="font-mono font-semibold text-[#5E1624] tracking-wider">
                        {appliedCoupon.code}
                      </p>
                      <p className="text-[11px] text-[#6B5B58]">{appliedCoupon.label}</p>
                    </div>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="p-1 text-[#8E7D74] hover:text-[#5E1624] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter code (e.g. THAMARAA15)"
                      className="flex-1 px-3.5 py-2.5 bg-[#FAF7F2] border border-[#D8CBB8] text-sm uppercase placeholder:normal-case focus:outline-none focus:border-[#5E1624]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#2B0910] hover:bg-[#5E1624] text-[#FAF7F2] text-[10px] uppercase tracking-[0.2em] font-semibold cursor-pointer transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponFeedback && (
                  <p
                    className={`mt-2 text-xs ${
                      couponFeedback.ok ? 'text-[#2D6A4F]' : 'text-[#8B1E2E]'
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}

                {/* Quick apply demo coupons */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {COUPONS.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => handleApplyCoupon(null, c.code)}
                      className="px-2.5 py-1 border border-dashed border-[#C5A059] text-[10px] font-mono tracking-wider text-[#5E1624] hover:bg-[#C5A059]/15 cursor-pointer"
                      title={c.label}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5 text-sm border-t border-[#D8CBB8] pt-5">
                <div className="flex justify-between text-[#5A4844]">
                  <span>Total MRP</span>
                  <span>{formatPrice(originalSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#5E1624]">
                  <span>Atelier Savings</span>
                  <span>−{formatPrice(productSavings)}</span>
                </div>
                <div className="flex justify-between text-[#5A4844]">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {appliedCoupon && couponDiscount > 0 && (
                  <div className="flex justify-between text-[#5E1624] font-medium">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span>−{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5A4844]">
                  <span>Insured Express Shipping</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}</span>
                </div>
                <div className="pt-4 mt-2 border-t border-[#D8CBB8] flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-[0.22em] font-semibold text-[#2A1719]">
                    Grand Total
                  </span>
                  <span className="font-display text-3xl font-semibold text-[#5E1624]">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="space-y-2 text-[11px] text-[#6B5B58] pt-2">
                <p className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#9D7A39]" />
                  <span>Free insured shipping on orders above ₹12,000</span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#9D7A39]" />
                  <span>Frontend demo checkout — no real payment is charged.</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
