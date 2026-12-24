import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  Heart,
  MessageCircle,
  ShieldCheck,
  Truck,
  Sparkles,
  RotateCcw,
  Check,
  ZoomIn,
  ChevronRight,
} from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/sarees';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import { buildProductWhatsappUrl } from '../components/EnquiryModal';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const { toggleWishlist, isWishlisted, showToast } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0],
    [slug]
  );

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || product.color);
  const [activeTab, setActiveTab] = useState('details');
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);

  // Local reviews state (allows user to add demo reviews)
  const [reviews, setReviews] = useState(product.reviews || []);
  const [reviewForm, setReviewForm] = useState({ author: '', rating: 5, title: '', comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    setSelectedImage(0);
    setSelectedColor(product.colors?.[0]?.name || product.color);
    setReviews(product.reviews || []);
    setShowReviewForm(false);
  }, [product]);

  const activeSwatch = product.colors?.find((c) => c.name === selectedColor);
  const wishlisted = isWishlisted(product.id);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id)
        .sort((a, b) => {
          const aSame = a.category === product.category ? 1 : 0;
          const bSame = b.category === product.category ? 1 : 0;
          return bSame - aSame;
        })
        .slice(0, 4),
    [product]
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.author.trim() || !reviewForm.comment.trim()) return;
    const newRev = {
      id: `user-${Date.now()}`,
      author: reviewForm.author.trim(),
      city: 'Verified Patron',
      rating: reviewForm.rating,
      date: 'Just now',
      verified: true,
      title: reviewForm.title.trim() || 'Exquisite saree craftsmanship',
      comment: reviewForm.comment.trim(),
    };
    setReviews((prev) => [newRev, ...prev]);
    setReviewForm({ author: '', rating: 5, title: '', comment: '' });
    setShowReviewForm(false);
    showToast('Thank you for sharing your review');
  };

  return (
    <div className="bg-[#FAF7F2]">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-4">
        <nav className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8E7D74]">
          <Link to="/" className="hover:text-[#5E1624]">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-[#5E1624]">
            Shop
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#5E1624]"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#5E1624] font-medium truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Multi-Image Gallery with Zoom */}
          <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 sm:w-22 shrink-0 overflow-x-auto no-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`w-18 sm:w-full aspect-[3/4] shrink-0 overflow-hidden border-2 transition-all cursor-pointer bg-[#EAE1D3] ${
                    selectedImage === i
                      ? 'border-[#5E1624]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>

            {/* Main Zoomable Image */}
            <div className="flex-1">
              <div
                onMouseEnter={() => setIsZooming(true)}
                onMouseLeave={() => setIsZooming(false)}
                onMouseMove={handleMouseMove}
                className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#E2D8C8] cursor-zoom-in"
              >
                <img
                  src={product.images[selectedImage] || product.images[0]}
                  alt={product.name}
                  style={{
                    filter: activeSwatch?.filter || 'none',
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                    transform: isZooming ? 'scale(2.05)' : 'scale(1)',
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-150 ease-out"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                  <span className="px-3 py-1 bg-[#5E1624] text-[#FAF7F2] text-[10px] uppercase tracking-[0.18em] font-semibold">
                    −{product.discount}% Off
                  </span>
                  {product.isBestseller && (
                    <span className="px-3 py-1 bg-[#FAF7F2]/92 text-[#2A1719] text-[10px] uppercase tracking-[0.18em] font-semibold border border-[#C5A059]/45">
                      Bestseller
                    </span>
                  )}
                </div>

                {/* Zoom cue */}
                <div className="hidden sm:flex items-center gap-1.5 absolute bottom-4 right-4 px-3 py-1.5 bg-[#FAF7F2]/90 border border-[#E2D8C8] text-[10px] uppercase tracking-[0.16em] text-[#4D3B38] pointer-events-none">
                  <ZoomIn className="w-3.5 h-3.5 text-[#9D7A39]" />
                  <span>Hover to Zoom</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#9D7A39] font-semibold">
                {product.category}
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#8E7D74]">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl text-[#2A1719] font-medium leading-[1.1] mt-2">
              {product.name}
            </h1>
            <p className="text-sm sm:text-base text-[#6B5B58] mt-2 font-light">
              {product.subtitle}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(product.rating)
                        ? 'fill-[#C5A059] text-[#C5A059]'
                        : 'text-[#DDD0BC]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-[#2A1719]">{product.rating.toFixed(1)}</span>
              <a
                href="#reviews"
                className="text-xs text-[#6B5B58] underline hover:text-[#5E1624]"
              >
                {reviews.length} patron review{reviews.length === 1 ? '' : 's'}
              </a>
            </div>

            {/* Pricing */}
            <div className="mt-6 pb-6 border-b border-[#E2D8C8] flex flex-wrap items-baseline gap-3">
              <span className="font-display text-4xl font-semibold text-[#5E1624]">
                {formatPrice(product.price)}
              </span>
              <span className="text-lg text-[#8E7D74] line-through">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="px-2.5 py-1 bg-[#5E1624]/10 text-[#5E1624] text-[11px] uppercase tracking-[0.14em] font-semibold">
                Save {formatPrice(product.originalPrice - product.price)} ({product.discount}%)
              </span>
              <p className="w-full text-[11px] text-[#7D6C66] mt-1">
                Inclusive of all taxes &middot; Complimentary heirloom muslin cover included.
              </p>
            </div>

            {/* Short Description */}
            <p className="mt-6 text-sm sm:text-[15px] text-[#4D3B38] leading-relaxed font-light">
              {product.description}
            </p>

            {/* Key Craft Meta */}
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-[#F4EFE6] border border-[#E2D8C8]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9D7A39] font-semibold">
                  Fabric
                </p>
                <p className="text-[#2A1719] font-medium mt-1">{product.fabric}</p>
              </div>
              <div className="p-3.5 bg-[#F4EFE6] border border-[#E2D8C8]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9D7A39] font-semibold">
                  Craft Origin
                </p>
                <p className="text-[#2A1719] font-medium mt-1">{product.craftOrigin}</p>
              </div>
              <div className="p-3.5 bg-[#F4EFE6] border border-[#E2D8C8]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9D7A39] font-semibold">
                  Occasion
                </p>
                <p className="text-[#2A1719] font-medium mt-1">{product.occasion}</p>
              </div>
              <div className="p-3.5 bg-[#F4EFE6] border border-[#E2D8C8]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9D7A39] font-semibold">
                  Artisan Hours
                </p>
                <p className="text-[#2A1719] font-medium mt-1">{product.weaveTime}</p>
              </div>
            </div>

            {/* Color Options */}
            <div className="mt-7">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B5B58] mb-3">
                Select Shade: <strong className="text-[#2A1719]">{selectedColor}</strong>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {product.colors?.map((swatch) => {
                  const active = selectedColor === swatch.name;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(swatch.name)}
                      className={`flex items-center gap-2 px-3 py-2 border text-xs transition-all cursor-pointer ${
                        active
                          ? 'border-[#5E1624] bg-[#F4EFE6] text-[#5E1624] font-semibold'
                          : 'border-[#DDD0BC] bg-[#FAF7F2] text-[#4D3B38] hover:border-[#C5A059]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Enquiry & Wishlist Buttons */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href={buildProductWhatsappUrl(product, selectedColor)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-13 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-semibold flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire Now</span>
              </a>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Save to wishlist"
                className={`w-13 h-13 border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#5E1624] border-[#5E1624] text-[#FAF7F2]'
                    : 'border-[#D8CBB8] text-[#2A1719] hover:border-[#5E1624] hover:text-[#5E1624]'
                }`}
              >
                <Heart className="w-5 h-5" fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Blouse Details Highlight */}
            <div className="mt-7 p-4 bg-[#F4EFE6] border-l-2 border-[#C5A059] text-sm text-[#4D3B38]">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#5E1624] font-semibold mb-1">
                Blouse &amp; Dimensions
              </p>
              <p className="font-light">{product.blouseDetails}</p>
              <p className="text-xs text-[#7D6C66] mt-1">{product.dimensions}</p>
            </div>

            {/* Service Promises */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#5A4844]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#9D7A39] shrink-0" />
                <span>Free express shipping ₹12k+</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#9D7A39] shrink-0" />
                <span>Silk Mark authenticated</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#9D7A39] shrink-0" />
                <span>7-day easy exchange</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Specs & Care */}
        <div className="mt-18 border-t border-[#E2D8C8] pt-10">
          <div className="flex flex-wrap gap-6 sm:gap-10 border-b border-[#E2D8C8]">
            {[
              { id: 'details', label: 'Craft Highlights' },
              { id: 'blouse', label: 'Blouse & Dimensions' },
              { id: 'care', label: 'Preservation & Care' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 text-xs uppercase tracking-[0.22em] font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[#5E1624] text-[#5E1624]'
                    : 'border-transparent text-[#8E7D74] hover:text-[#2A1719]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8 max-w-3xl text-sm sm:text-[15px] text-[#4D3B38] leading-relaxed">
            {activeTab === 'details' && (
              <ul className="space-y-3">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === 'blouse' && (
              <div className="space-y-3">
                <p>{product.blouseDetails}</p>
                <p className="text-[#6B5B58]">{product.dimensions}</p>
                <p className="text-xs text-[#9D7A39]">
                  Note: Accessories shown in editorial imagery are for styling reference only.
                </p>
              </div>
            )}
            {activeTab === 'care' && (
              <div className="space-y-3">
                <p>{product.care}</p>
                <p className="text-[#6B5B58]">
                  Refold your silk saree every three to four months to prevent permanent creasing
                  along zari borders. Avoid spraying perfume directly on metallic threads.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Customer Reviews */}
        <section id="reviews" className="mt-14 pt-14 border-t border-[#E2D8C8]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#9D7A39] font-semibold">
                Patron Impressions
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2A1719] mt-1">
                Customer Reviews ({reviews.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="px-6 py-3 border border-[#5E1624] text-[#5E1624] hover:bg-[#5E1624] hover:text-[#FAF7F2] text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer w-fit"
            >
              {showReviewForm ? 'Cancel' : 'Write a Review'}
            </button>
          </div>

          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              className="mb-10 p-6 sm:p-8 bg-[#F4EFE6] border border-[#E2D8C8] space-y-4 max-w-2xl"
            >
              <h3 className="font-display text-2xl text-[#2A1719]">Share Your Experience</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={reviewForm.author}
                  onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
                  className="px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                />
                <select
                  value={reviewForm.rating}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                  }
                  className="px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} Star{r === 1 ? '' : 's'}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                placeholder="Review headline"
                value={reviewForm.title}
                onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
              />
              <textarea
                rows={3}
                required
                placeholder="Share notes on fabric, drape, and zari artistry..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
              />
              <button
                type="submit"
                className="px-7 py-3 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#420D18] cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="p-6 bg-[#F4EFE6]/75 border border-[#E2D8C8] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-[#DDD0BC]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#8E7D74]">{rev.date}</span>
                  </div>
                  <h4 className="font-display text-xl text-[#2A1719] font-medium">{rev.title}</h4>
                  <p className="mt-2 text-sm text-[#5A4844] leading-relaxed font-light">
                    {rev.comment}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E2D8C8] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#5E1624]">{rev.author}</p>
                    <p className="text-[10px] text-[#7D6C66] uppercase tracking-[0.14em]">
                      {rev.city}
                    </p>
                  </div>
                  {rev.verified && (
                    <span className="flex items-center gap-1 text-[10px] text-[#9D7A39] uppercase tracking-[0.12em]">
                      <Check className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>

      {/* Related Products */}
      <section className="bg-[#F4EFE6] border-t border-[#E2D8C8] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="You May Also Adore"
            title="Related Heirlooms"
            subtitle="Thoughtfully paired silhouettes sharing similar artistry and color harmony."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {relatedProducts.map((item, i) => (
              <ProductCard key={item.id} product={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
