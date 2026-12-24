import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, Star, Heart, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/sarees';
import { buildProductWhatsappUrl } from './EnquiryModal';

export default function QuickViewModal() {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    toggleWishlist,
    isWishlisted,
  } = useStore();
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedImg, setSelectedImg] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0]?.name || product.color);
      setSelectedImg(0);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && product) setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, setQuickViewProduct]);

  const activeSwatch = product?.colors?.find((c) => c.name === selectedColor);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-[#2B0910]/65 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#C5A059]/40 shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 w-9 h-9 bg-[#FAF7F2]/90 border border-[#E2D8C8] flex items-center justify-center text-[#2A1719] hover:text-[#5E1624] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Gallery */}
            <div className="bg-[#EAE1D3] p-4 sm:p-5 flex flex-col gap-3">
              <div className="aspect-[3/4] overflow-hidden border border-[#E2D8C8] bg-[#F4EFE6]">
                <img
                  src={product.images[selectedImg] || product.images[0]}
                  alt={product.name}
                  style={{ filter: activeSwatch?.filter || 'none' }}
                  className="w-full h-full object-cover object-top transition-all duration-300"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.images.slice(0, 4).map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setSelectedImg(i)}
                    className={`aspect-[3/4] overflow-hidden border-2 transition-colors cursor-pointer ${
                      selectedImg === i ? 'border-[#5E1624]' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="p-6 sm:p-8 flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#9D7A39] font-semibold">
                {product.category} &middot; {product.sku}
              </span>
              <h2 className="font-display text-3xl text-[#2A1719] mt-2 leading-tight">
                {product.name}
              </h2>
              <p className="text-sm text-[#6B5B58] mt-1">{product.subtitle}</p>

              <div className="flex items-center gap-2 mt-3">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.round(product.rating)
                          ? 'fill-[#C5A059] text-[#C5A059]'
                          : 'text-[#D8CBB8]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#6B5B58]">
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="flex items-baseline gap-3 mt-4 pb-4 border-b border-[#EAE1D3]">
                <span className="font-display text-3xl font-semibold text-[#5E1624]">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-[#8E7D74] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="px-2 py-0.5 bg-[#5E1624]/10 text-[#5E1624] text-[10px] uppercase tracking-[0.14em] font-semibold">
                  Save {product.discount}%
                </span>
              </div>

              <p className="text-sm text-[#4D3B38] leading-relaxed mt-4">
                {product.description}
              </p>

              {/* Color Swatches */}
              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B5B58] mb-2">
                  Shade: <strong className="text-[#2A1719]">{selectedColor}</strong>
                </p>
                <div className="flex items-center gap-2.5">
                  {product.colors?.map((swatch) => (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(swatch.name)}
                      title={swatch.name}
                      className={`w-7 h-7 rounded-full p-0.5 border-2 transition-all cursor-pointer ${
                        selectedColor === swatch.name ? 'border-[#5E1624] scale-110' : 'border-transparent hover:border-[#C5A059]'
                      }`}
                    >
                      <span
                        className="block w-full h-full rounded-full border border-black/10"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Enquiry & Wishlist Actions */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={buildProductWhatsappUrl(product, selectedColor)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire Now</span>
                </a>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`w-12 h-12 border flex items-center justify-center transition-colors cursor-pointer ${
                    isWishlisted(product.id)
                      ? 'bg-[#5E1624] border-[#5E1624] text-[#FAF7F2]'
                      : 'border-[#D8CBB8] text-[#2A1719] hover:border-[#5E1624] hover:text-[#5E1624]'
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    fill={isWishlisted(product.id) ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-[#EAE1D3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5B58]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#9D7A39]" />
                  <span>{product.fabric} &middot; Unstitched blouse included</span>
                </span>
                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="flex items-center gap-1 text-[#5E1624] font-semibold uppercase tracking-[0.16em] text-[10px] hover:text-[#9D7A39]"
                >
                  <span>Full Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
