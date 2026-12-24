import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X, Search, ArrowUpDown, ArrowLeft, RotateCcw } from 'lucide-react';
import {
  PRODUCTS,
  CATEGORIES,
  FABRICS,
  COLORS,
  OCCASIONS,
  formatPrice,
} from '../data/sarees';
import ProductCard from '../components/ProductCard';

const MAX_PRICE = 70000;

export default function ShopPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';
  const initialSort = searchParams.get('sort') || 'featured';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedFabrics, setSelectedFabrics] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedOccasions, setSelectedOccasions] = useState([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState(initialSort);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL params when user navigates from navbar/category cards
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSearchQuery(searchParams.get('search') || '');
    setSortBy(searchParams.get('sort') || 'featured');
  }, [searchParams]);

  const toggleItem = (list, setList, value) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedFabrics([]);
    setSelectedColors([]);
    setSelectedOccasions([]);
    setMaxPrice(MAX_PRICE);
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({});
  };

  const handleCategoryChange = (catName) => {
    setSelectedCategory(catName);
    const next = new URLSearchParams(searchParams);
    if (catName === 'All') next.delete('category');
    else next.set('category', catName);
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All') {
        const matchesCat =
          product.category === selectedCategory || product.tags?.includes(selectedCategory);
        if (!matchesCat) return false;
      }
      if (selectedFabrics.length > 0 && !selectedFabrics.includes(product.fabric)) {
        return false;
      }
      if (selectedColors.length > 0) {
        const productColorNames = [
          product.color,
          ...(product.colors?.map((c) => c.name) || []),
        ];
        if (!selectedColors.some((c) => productColorNames.includes(c))) return false;
      }
      if (selectedOccasions.length > 0 && !selectedOccasions.includes(product.occasion)) {
        return false;
      }
      if (product.price > maxPrice) return false;
      if (q) {
        const hay = [
          product.name,
          product.subtitle,
          product.category,
          product.fabric,
          product.color,
          product.occasion,
          product.description,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'discount':
        sorted.sort((a, b) => b.discount - a.discount);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        sorted.sort(
          (a, b) => Number(b.isBestseller) - Number(a.isBestseller) || b.rating - a.rating
        );
    }
    return sorted;
  }, [
    selectedCategory,
    selectedFabrics,
    selectedColors,
    selectedOccasions,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    selectedFabrics.length +
    selectedColors.length +
    selectedOccasions.length +
    (maxPrice < MAX_PRICE ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const FilterPanelContent = () => (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#5E1624] font-semibold mb-3.5 pb-2 border-b border-[#E2D8C8]">
          Category
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={`w-full text-left py-1 text-sm flex items-center justify-between transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'text-[#5E1624] font-semibold'
                : 'text-[#5A4844] hover:text-[#5E1624]'
            }`}
          >
            <span>All Sarees</span>
            <span className="text-xs text-[#8E7D74]">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter(
              (p) => p.category === cat.name || p.tags?.includes(cat.name)
            ).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.name)}
                className={`w-full text-left py-1 text-sm flex items-center justify-between transition-colors cursor-pointer ${
                  selectedCategory === cat.name
                    ? 'text-[#5E1624] font-semibold'
                    : 'text-[#5A4844] hover:text-[#5E1624]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs text-[#8E7D74]">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-3.5 pb-2 border-b border-[#E2D8C8]">
          <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#5E1624] font-semibold">
            Max Price
          </h3>
          <span className="text-xs font-semibold text-[#2A1719]">{formatPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={2000}
          max={MAX_PRICE}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="luxury-range w-full"
        />
        <div className="flex justify-between text-[11px] text-[#8E7D74] mt-2">
          <span>₹2,000</span>
          <span>₹70,000</span>
        </div>
      </div>

      {/* Fabric */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#5E1624] font-semibold mb-3.5 pb-2 border-b border-[#E2D8C8]">
          Fabric
        </h3>
        <div className="space-y-2">
          {FABRICS.map((fabric) => {
            const checked = selectedFabrics.includes(fabric);
            return (
              <label
                key={fabric}
                className="flex items-center gap-2.5 text-sm text-[#4D3B38] cursor-pointer hover:text-[#5E1624]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(selectedFabrics, setSelectedFabrics, fabric)}
                  className="accent-[#5E1624] w-4 h-4 cursor-pointer"
                />
                <span>{fabric}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#5E1624] font-semibold mb-3.5 pb-2 border-b border-[#E2D8C8]">
          Color Palette
        </h3>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((color) => {
            const active = selectedColors.includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => toggleItem(selectedColors, setSelectedColors, color.name)}
                className={`flex items-center gap-2 px-2.5 py-1.5 border text-xs transition-all cursor-pointer ${
                  active
                    ? 'border-[#5E1624] bg-[#5E1624]/8 text-[#5E1624] font-semibold'
                    : 'border-[#DDD0BC] bg-[#FAF7F2] text-[#4D3B38] hover:border-[#C5A059]'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/15"
                  style={{ backgroundColor: color.hex }}
                />
                <span>{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#5E1624] font-semibold mb-3.5 pb-2 border-b border-[#E2D8C8]">
          Occasion
        </h3>
        <div className="space-y-2">
          {OCCASIONS.map((occasion) => {
            const checked = selectedOccasions.includes(occasion);
            return (
              <label
                key={occasion}
                className="flex items-center gap-2.5 text-sm text-[#4D3B38] cursor-pointer hover:text-[#5E1624]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(selectedOccasions, setSelectedOccasions, occasion)}
                  className="accent-[#5E1624] w-4 h-4 cursor-pointer"
                />
                <span>{occasion}</span>
              </label>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full py-2.5 border border-[#5E1624]/40 text-[#5E1624] hover:bg-[#5E1624] hover:text-[#FAF7F2] text-[10px] uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Page Banner */}
      <section className="bg-[#F4EFE6] border-b border-[#E2D8C8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-4 mb-4">
            <button
              type="button"
              onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
              aria-label="Go back"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#C5A059]/60 bg-[#FAF7F2] hover:bg-[#5E1624] text-[#5E1624] hover:text-[#FAF7F2] hover:border-[#5E1624] text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#8E7D74]">
              <Link to="/" className="hover:text-[#5E1624]">
                Home
              </Link>{' '}
              <span className="mx-2">/</span>
              <span className="text-[#5E1624] font-medium">
                {selectedCategory === 'All' ? 'All Sarees' : selectedCategory}
              </span>
            </div>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-[#2A1719] font-medium">
            {selectedCategory === 'All' ? 'The Saree Atelier' : selectedCategory}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#6B5B58] max-w-2xl font-light">
            {CATEGORIES.find((c) => c.name === selectedCategory)?.description ||
              'Discover handcrafted pure silk, Kanchipuram, Banarasi, cotton, and couture designer drapes tailored for timeless occasions.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
        <div className="flex flex-col">
          {/* Main Product Area */}
          <div className="w-full min-w-0">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-6 mb-7 border-b border-[#E2D8C8]">
              <div className="flex items-center gap-3 flex-1">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="flex items-center gap-2 px-4 py-2.5 border border-[#D8CBB8] bg-[#F4EFE6] hover:border-[#5E1624] text-[11px] uppercase tracking-[0.18em] font-semibold text-[#2A1719] transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
                </button>

                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-[#9D7A39] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by name, weave, color..."
                    className="w-full pl-9 pr-8 py-2.5 bg-[#F4EFE6]/70 border border-[#E2D8C8] text-sm text-[#2A1719] placeholder:text-[#8E7D74] focus:outline-none focus:border-[#5E1624]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E7D74] hover:text-[#5E1624]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="text-xs text-[#6B5B58] whitespace-nowrap">
                  <strong className="text-[#2A1719]">{filteredProducts.length}</strong> piece
                  {filteredProducts.length === 1 ? '' : 's'}
                </span>

                <div className="flex items-center gap-2 border border-[#E2D8C8] bg-[#FAF7F2] px-3 py-2">
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#9D7A39]" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort sarees"
                    className="bg-transparent text-xs uppercase tracking-[0.14em] text-[#2A1719] font-medium focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">New Arrivals</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="discount">Highest Discount</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filter Pills */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {selectedCategory !== 'All' && (
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('All')}
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#5E1624]/10 text-[#5E1624] text-xs border border-[#5E1624]/25 cursor-pointer"
                  >
                    {selectedCategory} <X className="w-3 h-3" />
                  </button>
                )}
                {selectedFabrics.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => toggleItem(selectedFabrics, setSelectedFabrics, f)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#5E1624]/10 text-[#5E1624] text-xs border border-[#5E1624]/25 cursor-pointer"
                  >
                    {f} <X className="w-3 h-3" />
                  </button>
                ))}
                {selectedColors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleItem(selectedColors, setSelectedColors, c)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#5E1624]/10 text-[#5E1624] text-xs border border-[#5E1624]/25 cursor-pointer"
                  >
                    {c} <X className="w-3 h-3" />
                  </button>
                ))}
                {selectedOccasions.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => toggleItem(selectedOccasions, setSelectedOccasions, o)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#5E1624]/10 text-[#5E1624] text-xs border border-[#5E1624]/25 cursor-pointer"
                  >
                    {o} <X className="w-3 h-3" />
                  </button>
                ))}
                {maxPrice < MAX_PRICE && (
                  <button
                    type="button"
                    onClick={() => setMaxPrice(MAX_PRICE)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#5E1624]/10 text-[#5E1624] text-xs border border-[#5E1624]/25 cursor-pointer"
                  >
                    Under {formatPrice(maxPrice)} <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs text-[#9D7A39] underline hover:text-[#5E1624] ml-1 cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-[#F4EFE6] border border-[#E2D8C8] px-6">
                <p className="font-display text-3xl text-[#2A1719]">
                  No sarees match your current selection
                </p>
                <p className="text-sm text-[#6B5B58] mt-2">
                  Try widening your price range or clearing one or more filters to view more pieces.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-6 px-7 py-3 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] hover:bg-[#420D18] cursor-pointer"
                >
                  Show All Sarees
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide-out Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-[#2B0910]/55 z-[80]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 290 }}
              className="fixed top-0 left-0 bottom-0 w-[86vw] max-w-sm bg-[#FAF7F2] z-[90] flex flex-col shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-[#E2D8C8] flex items-center justify-between bg-[#F4EFE6]">
                <span className="font-display text-2xl text-[#2A1719]">Filter Sarees</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-2 text-[#2A1719]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <FilterPanelContent />
              </div>
              <div className="p-4 border-t border-[#E2D8C8] bg-[#F4EFE6]">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full py-3.5 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] font-semibold"
                >
                  Show {filteredProducts.length} Sarees
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
