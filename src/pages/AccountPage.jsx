import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, LogOut, Package, Heart, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/sarees';

export default function AccountPage() {
  const { user, orders, wishlist, loginDemo, registerDemo, logoutDemo } = useStore();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'login') {
      loginDemo(form.email);
    } else {
      registerDemo(form.name, form.email, form.phone);
    }
    setForm({ name: '', email: '', phone: '', password: '' });
  };

  if (user) {
    return (
      <div className="bg-[#FAF7F2] min-h-[70vh] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-[#2B0910] text-[#FAF7F2] p-8 sm:p-10 border border-[#C5A059]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 border border-[#C5A059] flex items-center justify-center text-[#DFC388]">
                <User className="w-7 h-7" strokeWidth={1.4} />
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#DFC388]">
                  <Sparkles className="w-3 h-3" /> {user.tier}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl capitalize mt-1">{user.name}</h1>
                <p className="text-xs text-[#DFD4C4] mt-1">
                  {user.email} &middot; Member since {user.memberSince}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={logoutDemo}
              className="px-6 py-2.5 border border-[#C5A059]/60 text-[#DFC388] hover:bg-[#C5A059] hover:text-[#2B0910] text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center gap-2 transition-colors w-fit cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="p-6 bg-[#F4EFE6] border border-[#E2D8C8]">
              <Package className="w-5 h-5 text-[#9D7A39] mb-2" />
              <p className="font-display text-3xl text-[#5E1624]">{orders.length}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6B5B58] mt-1">
                Placed Orders
              </p>
            </div>
            <Link
              to="/wishlist"
              className="p-6 bg-[#F4EFE6] border border-[#E2D8C8] hover:border-[#C5A059] transition-colors"
            >
              <Heart className="w-5 h-5 text-[#9D7A39] mb-2" />
              <p className="font-display text-3xl text-[#5E1624]">{wishlist.length}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6B5B58] mt-1">
                Saved Wishlist
              </p>
            </Link>
            <div className="p-6 bg-[#F4EFE6] border border-[#E2D8C8]">
              <Sparkles className="w-5 h-5 text-[#9D7A39] mb-2" />
              <p className="font-display text-3xl text-[#5E1624]">THAMARAA15</p>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6B5B58] mt-1">
                Active Privé Code
              </p>
            </div>
          </div>

          {/* Orders History */}
          <div className="mt-12">
            <h2 className="font-display text-3xl text-[#2A1719] mb-6">Order History</h2>
            {orders.length === 0 ? (
              <div className="p-10 bg-[#F4EFE6] border border-[#E2D8C8] text-center">
                <p className="font-display text-2xl text-[#2A1719]">No orders placed yet</p>
                <p className="text-sm text-[#6B5B58] mt-1">
                  Your confirmed demo orders will appear here.
                </p>
                <Link
                  to="/shop"
                  className="mt-5 inline-block px-7 py-3 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em]"
                >
                  Explore Sarees
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-6 bg-[#F4EFE6] border border-[#E2D8C8] flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-mono text-sm font-semibold text-[#5E1624]">{order.id}</p>
                      <p className="text-xs text-[#6B5B58] mt-1">
                        {order.date} &middot; {order.items.length} item(s)
                      </p>
                      <span className="inline-block mt-2 px-3 py-1 bg-[#FAF7F2] border border-[#C5A059]/45 text-[10px] uppercase tracking-[0.16em] text-[#5E1624]">
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-2">
                        {order.items.slice(0, 3).map((item) => (
                          <img
                            key={item.key}
                            src={item.image}
                            alt={item.name}
                            className="w-11 h-14 object-cover object-top border-2 border-[#FAF7F2]"
                          />
                        ))}
                      </div>
                      <p className="font-display text-2xl font-semibold text-[#5E1624]">
                        {formatPrice(order.total)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] min-h-[75vh] py-14 lg:py-20 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 bg-[#F4EFE6] border border-[#E2D8C8] overflow-hidden shadow-sm">
        {/* Editorial Side Image */}
        <div className="relative hidden md:block bg-[#2B0910]">
          <img
            src="/images/saree-traditional.png"
            alt="THAMARAA Privé Account"
            className="w-full h-full object-cover object-top opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B0910]/90 via-[#2B0910]/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-[#FAF7F2]">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#DFC388]">
              THAMARAA Privé
            </p>
            <h2 className="font-display text-3xl mt-2 leading-tight">
              A private circle of handloom patrons.
            </h2>
            <p className="text-xs text-[#E6DBCB] mt-2 font-light">
              Save cherished drapes, track orders, and enjoy seasonal bridal trunk previews.
            </p>
          </div>
        </div>

        {/* Auth Form */}
        <div className="p-8 sm:p-10 bg-[#FAF7F2]">
          <div className="flex border-b border-[#E2D8C8] mb-7">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 pb-3 text-xs uppercase tracking-[0.22em] font-semibold border-b-2 transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'border-[#5E1624] text-[#5E1624]'
                  : 'border-transparent text-[#8E7D74]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 pb-3 text-xs uppercase tracking-[0.22em] font-semibold border-b-2 transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'border-[#5E1624] text-[#5E1624]'
                  : 'border-transparent text-[#8E7D74]'
              }`}
            >
              Create Account
            </button>
          </div>

          <h1 className="font-display text-3xl text-[#2A1719]">
            {mode === 'login' ? 'Welcome Back' : 'Join the Atelier'}
          </h1>
          <p className="text-xs text-[#6B5B58] mt-1 mb-6">
            Demo account authentication — stored safely in your browser only.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Meera Krishnan"
                  className="w-full px-4 py-3 bg-[#F4EFE6]/60 border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                />
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                Email Address
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-[#F4EFE6]/60 border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 bg-[#F4EFE6]/60 border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                />
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                Password
              </label>
              <input
                required
                type="password"
                minLength={4}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-[#F4EFE6]/60 border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-semibold transition-colors cursor-pointer mt-2"
            >
              {mode === 'login' ? 'Sign In to THAMARAA' : 'Create Privé Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
