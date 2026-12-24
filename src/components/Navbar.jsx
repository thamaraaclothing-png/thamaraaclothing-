import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  User,
  Heart,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/sarees';

const MEGA_CATEGORIES = [
  { label: 'BANARASI', to: '/shop?category=Banarasi' },
  { label: 'CHANDERI', to: '/shop?category=Chanderi' },
  { label: 'FESTIVE SALE', to: '/shop?sort=discount' },
  { label: 'GADWAL', to: '/shop?category=Gadwal' },
  { label: 'KANCHIPURAM', to: '/shop?category=Kanchipuram%20Sarees' },
  { label: 'LEHENGA', to: '/shop?category=Lehengas' },
  { label: 'MANGALAGIRI', to: '/shop?category=Mangalagiri' },
  { label: 'ORGANZA', to: '/shop?category=Organza' },
  { label: 'PAITHANI', to: '/shop?category=Paithani' },
  { label: 'PATOLA', to: '/shop?category=Patola' },
  { label: 'TUSSAR', to: '/shop?category=Tussar' },
  { label: 'VENKATAGIRI', to: '/shop?category=Venkatagiri%20Sarees' },
];

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Contact', to: '/contact' },
];

const HOUSE_LINKS = [
  { label: 'All Collections', to: '/collections' },
  { label: 'New Arrivals', to: '/shop?sort=newest' },
  { label: 'Bestselling Sarees', to: '/shop?sort=rating' },
  { label: 'Our Heritage', to: '/about' },
  { label: 'Saved Wishlist', to: '/wishlist' },
  { label: 'Shopping Bag', to: '/cart' },
  { label: 'Privé Account', to: '/account' },
];

export default function Navbar() {
  const { wishlist, setSearchOpen, user } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const overlayMode = isHome;

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`w-full z-50 ${
        isHome ? 'absolute top-0 inset-x-0' : 'relative'
      }`}
    >
      {/* Centered Stacked Luxury Navigation */}
      <nav
        className={`w-full transition-all duration-400 ${
          overlayMode
            ? 'bg-transparent'
            : 'bg-[#FAF7F2]/96 backdrop-blur-md border-b border-[#E2D8C8] shadow-[0_8px_30px_rgba(42,23,25,0.07)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Top Row: Left Search | Center Brand Logo | Right Icons */}
          <div className="grid grid-cols-3 items-center pt-3.5 pb-2.5 sm:pt-4 sm:pb-3">
            {/* Left: Mobile menu + Search */}
            <div className="flex items-center gap-1 sm:gap-2 justify-self-start">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className={`lg:hidden p-2 -ml-2 transition-colors cursor-pointer ${
                  overlayMode
                    ? 'text-[#FAF7F2] hover:text-[#DFC388]'
                    : 'text-[#2A1719] hover:text-[#5E1624]'
                }`}
              >
                <Menu className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search sarees"
                className={`p-2 flex items-center gap-2 transition-colors cursor-pointer ${
                  overlayMode
                    ? 'text-[#FAF7F2] hover:text-[#DFC388]'
                    : 'text-[#2A1719] hover:text-[#5E1624]'
                }`}
              >
                <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
                <span className="hidden md:inline text-[11px] uppercase tracking-[0.22em] font-medium">
                  Search
                </span>
              </button>
            </div>

            {/* Center: Brand Logo */}
            <div className="justify-self-center">
              <Link
                to="/"
                aria-label="THAMARAA Home"
                className="group flex items-center justify-center transition-transform duration-300 hover:scale-[1.02]"
              >
                <img
                  src="/images/thamaraa-logo.png"
                  alt="THAMARAA Clothing GV LLP"
                  className={`w-auto object-contain transition-all duration-300 ${
                    overlayMode
                      ? 'h-14 sm:h-16 brightness-0 invert drop-shadow-[0_2px_12px_rgba(43,9,16,0.55)]'
                      : 'h-11 sm:h-13'
                  }`}
                />
              </Link>
            </div>

            {/* Right spacer to keep centered logo balanced */}
            <div aria-hidden="true" />
          </div>

          {/* Second Row: Centered Desktop Nav Links (HOME · SHOP · CONTACT · MEGA ⌄) */}
          <div
            className="relative hidden lg:block"
            onMouseLeave={() => setMegaOpen(false)}
          >
            <ul
              className={`flex items-center justify-center gap-10 pb-3.5 pt-1 transition-all duration-300 ${
                overlayMode ? 'border-t border-transparent' : 'border-t border-[#EAE1D3]/80 pt-2.5'
              }`}
            >
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onMouseEnter={() => setMegaOpen(false)}
                    className={({ isActive }) =>
                      `relative py-1 text-[11.5px] uppercase tracking-[0.24em] font-medium transition-colors duration-200 ${
                        overlayMode
                          ? isActive
                            ? 'text-[#DFC388]'
                            : 'text-[#FAF7F2]/92 hover:text-[#DFC388]'
                          : isActive
                          ? 'text-[#5E1624]'
                          : 'text-[#3B2628] hover:text-[#5E1624]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#C5A059] transition-all duration-300 ${
                            isActive ? 'w-full' : 'w-0'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}

              {/* MEGA Dropdown Trigger */}
              <li onMouseEnter={() => setMegaOpen(true)}>
                <button
                  type="button"
                  onClick={() => setMegaOpen((prev) => !prev)}
                  aria-expanded={megaOpen}
                  className={`relative py-1 text-[11.5px] uppercase tracking-[0.24em] font-medium flex items-center gap-1.5 transition-colors duration-200 cursor-pointer ${
                    overlayMode
                      ? megaOpen
                        ? 'text-[#DFC388]'
                        : 'text-[#FAF7F2]/92 hover:text-[#DFC388]'
                      : megaOpen
                      ? 'text-[#5E1624]'
                      : 'text-[#3B2628] hover:text-[#5E1624]'
                  }`}
                >
                  <span>Mega</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      megaOpen ? 'rotate-180' : ''
                    }`}
                  />
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#C5A059] transition-all duration-300 ${
                      megaOpen ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              </li>
            </ul>

            {/* Mega Menu Dropdown Panel */}
            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full w-full max-w-6xl bg-[#FAF7F2] border border-[#C5A059]/45 shadow-[0_24px_60px_rgba(43,9,16,0.22)] px-8 py-7 z-50"
                >
                  <div className="flex items-center gap-8">
                    {/* Left: All Categories & Pill CTA */}
                    <div className="shrink-0 flex flex-col items-start gap-4 pr-2">
                      <p className="text-lg font-semibold text-[#1F242B] tracking-tight">
                        All Categories
                      </p>
                      <Link
                        to="/shop"
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8B1D24] hover:bg-[#5E1624] text-[#FAF7F2] text-xs font-semibold tracking-wide transition-colors shadow-sm"
                      >
                        <span>All Products</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    {/* Right: 6 x 2 Burgundy Category Tiles */}
                    <div className="flex-1 grid grid-cols-6 gap-3">
                      {MEGA_CATEGORIES.map((tile) => (
                        <Link
                          key={tile.label}
                          to={tile.to}
                          onClick={() => setMegaOpen(false)}
                          className="h-12 px-3 rounded-[4px] bg-[#8B1D24] hover:bg-[#5E1624] text-[#FAF7F2] text-[11px] font-bold tracking-[0.08em] uppercase flex items-center justify-center text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap"
                        >
                          {tile.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#2B0910]/55 backdrop-blur-[2px] z-[60] lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 280 }}
              className="fixed top-0 left-0 bottom-0 w-[86vw] max-w-sm bg-[#FAF7F2] z-[70] flex flex-col shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2D8C8]">
                <Link to="/" className="flex items-center">
                  <img
                    src="/images/thamaraa-logo.png"
                    alt="THAMARAA Clothing GV LLP"
                    className="h-10 w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-[#2A1719] hover:text-[#5E1624]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                <div className="space-y-1">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center justify-between py-3 border-b border-[#EAE1D3] text-sm uppercase tracking-[0.18em] text-[#2A1719] hover:text-[#5E1624]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#C5A059]" />
                    </Link>
                  ))}
                </div>

                <div className="mt-7">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#9D7A39] font-semibold mb-3">
                    Mega — Explore
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {HOUSE_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="py-1.5 text-sm text-[#4D3B38] hover:text-[#5E1624] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#9D7A39] font-semibold mb-4">
                    Shop by Category
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${encodeURIComponent(cat.name)}`}
                        className="py-1.5 text-sm text-[#4D3B38] hover:text-[#5E1624] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#F4EFE6] border-t border-[#E2D8C8] flex items-center justify-between text-xs uppercase tracking-[0.16em]">
                <Link to="/account" className="flex items-center gap-2 text-[#5E1624] font-medium">
                  <User className="w-4 h-4" />
                  <span>{user ? user.name.split(' ')[0] : 'Sign In'}</span>
                </Link>
                <Link to="/wishlist" className="flex items-center gap-2 text-[#5E1624] font-medium">
                  <Heart className="w-4 h-4" />
                  <span>Wishlist ({wishlist.length})</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
