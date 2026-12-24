import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Banknote,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/sarees';

export default function CheckoutPage() {
  const {
    cart,
    subtotal,
    appliedCoupon,
    couponDiscount,
    shippingFee,
    grandTotal,
    user,
    placeOrder,
  } = useStore();

  const [shipping, setShipping] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    notes: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const order = placeOrder(shipping, paymentMethod);
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#FAF7F2] min-h-[75vh] py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto bg-[#F4EFE6] border border-[#C5A059]/60 p-8 sm:p-12 text-center shadow-sm"
        >
          <div className="w-16 h-16 rounded-full bg-[#5E1624] text-[#DFC388] flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8" strokeWidth={1.6} />
          </div>
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#9D7A39] font-semibold">
            Order Confirmation (Demo)
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#2A1719] font-medium mt-2">
            Thank You, {confirmedOrder.shippingDetails.fullName.split(' ')[0] || 'Patron'}
          </h1>
          <p className="text-sm sm:text-base text-[#5A4844] mt-3 leading-relaxed font-light">
            Your heirloom saree order has been received. A confirmation dispatch preview has been
            recorded locally in your account history.
          </p>

          <div className="mt-8 p-5 bg-[#FAF7F2] border border-[#E2D8C8] text-left space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#7D6C66]">Order Reference</span>
              <span className="font-mono font-semibold text-[#5E1624]">{confirmedOrder.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7D6C66]">Order Date</span>
              <span className="text-[#2A1719]">{confirmedOrder.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7D6C66]">Payment Mode</span>
              <span className="text-[#2A1719] uppercase text-xs font-semibold">
                {confirmedOrder.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : confirmedOrder.paymentMethod === 'card'
                  ? 'Credit / Debit Card (Demo)'
                  : 'UPI Instant Pay (Demo)'}
              </span>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-[#EAE1D3]">
              <span className="text-[#2A1719] font-semibold">Total Value</span>
              <span className="font-display text-2xl font-semibold text-[#5E1624]">
                {formatPrice(confirmedOrder.total)}
              </span>
            </div>
          </div>

          <div className="mt-6 text-left space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9D7A39] font-semibold">
              Curated Pieces ({confirmedOrder.items.length})
            </p>
            {confirmedOrder.items.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between text-sm bg-[#FAF7F2] p-3 border border-[#EAE1D3]"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-12 object-cover object-top"
                  />
                  <div>
                    <p className="font-medium text-[#2A1719]">{item.name}</p>
                    <p className="text-[11px] text-[#7D6C66]">
                      Qty {item.quantity} &middot; {item.color}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-[#5E1624]">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/account"
              className="px-7 py-3.5 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#420D18]"
            >
              View Order History
            </Link>
            <Link
              to="/shop"
              className="px-7 py-3.5 border border-[#5E1624] text-[#5E1624] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#5E1624] hover:text-[#FAF7F2]"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF7F2] min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-4xl text-[#2A1719]">No items ready for checkout</h1>
        <p className="text-sm text-[#6B5B58] mt-2">
          Add a saree to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 px-8 py-3.5 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] font-semibold"
        >
          Shop Sarees
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-10 pb-6 border-b border-[#E2D8C8] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#9D7A39] font-semibold">
              Secure Atelier Checkout
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-[#2A1719] font-medium mt-1">
              Complete Your Order
            </h1>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-[#6B5B58]">
            <Lock className="w-3.5 h-3.5 text-[#9D7A39]" /> Frontend Demo Mode — No Real Charge
          </span>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Shipping & Payment */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-[#F4EFE6]/70 border border-[#E2D8C8] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl text-[#2A1719]">1. Shipping Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={shipping.fullName}
                    onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                    placeholder="Ananya Sharma"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={shipping.email}
                    onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                    placeholder="ananya@example.com"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={shipping.phone}
                    onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    Street Address / Residence *
                  </label>
                  <input
                    required
                    type="text"
                    value={shipping.address}
                    onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                    placeholder="Apartment, building name, street"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    City *
                  </label>
                  <input
                    required
                    type="text"
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    placeholder="Mumbai"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    State *
                  </label>
                  <input
                    required
                    type="text"
                    value={shipping.state}
                    onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    required
                    type="text"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    value={shipping.pincode}
                    onChange={(e) => setShipping({ ...shipping, pincode: e.target.value })}
                    placeholder="400001"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    Gift / Blouse Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={shipping.notes}
                    onChange={(e) => setShipping({ ...shipping, notes: e.target.value })}
                    placeholder="Handwritten gift note..."
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-[#F4EFE6]/70 border border-[#E2D8C8] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl text-[#2A1719]">2. Payment Preference (Demo)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'upi', label: 'UPI / QR Pay', Icon: Smartphone },
                  { id: 'card', label: 'Credit / Debit Card', Icon: CreditCard },
                  { id: 'cod', label: 'Cash on Delivery', Icon: Banknote },
                ].map(({ id, label, Icon }) => {
                  const active = paymentMethod === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`p-4 border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#5E1624] bg-[#FAF7F2] text-[#5E1624]'
                          : 'border-[#D8CBB8] bg-[#FAF7F2]/60 text-[#5A4844] hover:border-[#C5A059]'
                      }`}
                    >
                      <Icon className="w-5 h-5 mb-2" strokeWidth={1.6} />
                      <p className="text-xs uppercase tracking-[0.14em] font-semibold">{label}</p>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#6B5B58]">
                This is a simulated frontend storefront. Submitting completes an instant order
                confirmation demo with no real payment transaction.
              </p>
            </div>
          </div>

          {/* Right: Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 bg-[#F4EFE6] border border-[#E2D8C8] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl text-[#2A1719] pb-3 border-b border-[#D8CBB8]">
                Order Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>

              <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.key} className="flex gap-3.5 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 aspect-[3/4] object-cover object-top border border-[#E2D8C8]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg leading-tight text-[#2A1719] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#7D6C66]">
                        {item.color} &middot; Qty {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-[#5E1624] shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#D8CBB8] space-y-2 text-sm">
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
                <div className="pt-3 border-t border-[#D8CBB8] flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-[0.22em] font-semibold">
                    Total Payable
                  </span>
                  <span className="font-display text-3xl font-semibold text-[#5E1624]">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Confirm Order (Demo)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#7D6C66]">
                <ShieldCheck className="w-4 h-4 text-[#9D7A39]" />
                <span>Silk Mark Certified &middot; Insured Heirloom Dispatch</span>
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
