import { useState, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, CATEGORIES, formatPrice } from '../data/sarees';

const POPULAR_TERMS = ['Kanchipuram', 'Banarasi', 'Burgundy', 'Ivory', 'Bridal', 'Organza', 'Kasavu'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.occasion.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-[#2B0910]/60 backdrop-blur-[3px] z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 inset-x-0 bg-[#FAF7F2] z-[90] border-b border-[#C5A059]/40 shadow-2xl max-h-[88vh] overflow-y-auto"
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#9D7A39] font-semibold">
                  Search The Atelier
                </span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2 text-[#2A1719] hover:text-[#5E1624] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="relative flex items-center border-b-2 border-[#5E1624]/30 focus-within:border-[#5E1624] pb-3">
                <Search className="w-5 h-5 text-[#9D7A39] mr-3 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Kanchipuram, Banarasi silk, burgundy bridal..."
                  className="w-full bg-transparent font-display text-2xl sm:text-3xl text-[#2A1719] placeholder:text-[#A5938A] focus:outline-none"
                />
                {query && (
                  <button
                    type="submit"
                    className="ml-3 px-5 py-2 bg-[#5E1624] text-[#FAF7F2] text-[10px] uppercase tracking-[0.2em] hover:bg-[#420D18] shrink-0 cursor-pointer"
                  >
                    Search
                  </button>
                )}
              </form>

              {/* Popular chips */}
              <div className="flex flex-wrap items-center gap-2 mt-5">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#8E7D74] mr-1">
                  Trending:
                </span>
                {POPULAR_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-1 border border-[#DDD0BC] text-xs text-[#4D3B38] hover:border-[#5E1624] hover:text-[#5E1624] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Live results */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B5B58]">
                    {query.trim()
                      ? `Showing ${matches.length} matching saree${matches.length === 1 ? '' : 's'}`
                      : 'Curated Highlights'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(query.trim() ? `/shop?search=${encodeURIComponent(query.trim())}` : '/shop');
                    }}
                    className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#5E1624] font-semibold hover:text-[#9D7A39] cursor-pointer"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {matches.length === 0 ? (
                  <div className="py-10 text-center border border-[#EAE1D3] bg-[#F4EFE6]">
                    <p className="font-display text-2xl text-[#2A1719]">
                      No sarees found for &ldquo;{query}&rdquo;
                    </p>
                    <p className="text-sm text-[#6B5B58] mt-1">
                      Explore one of our signature categories below.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 mt-4">
                      {CATEGORIES.slice(0, 5).map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/shop?category=${encodeURIComponent(cat.name)}`}
                          onClick={() => setSearchOpen(false)}
                          className="px-4 py-1.5 bg-[#FAF7F2] border border-[#D8CBB8] text-xs hover:border-[#5E1624] hover:text-[#5E1624]"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                    {matches.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group"
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#E2D8C8]">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 font-display text-lg leading-snug text-[#2A1719] group-hover:text-[#5E1624] line-clamp-1">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#5E1624] font-semibold mt-0.5">
                          {formatPrice(product.price)}{' '}
                          <span className="text-[#8E7D74] line-through font-normal ml-1">
                            {formatPrice(product.originalPrice)}
                          </span>
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
