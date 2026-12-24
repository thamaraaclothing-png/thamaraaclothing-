import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, Star } from 'lucide-react';
import { formatPrice } from '../data/sarees';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product, index = 0 }) {
  const { toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col bg-[#FAF7F2]"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE1D3] border border-[#E2D8C8]/70">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
              product.images[0]?.includes('hero-saree')
                ? 'object-[72%_18%]'
                : product.images[0]?.includes('bridal-banner')
                ? 'object-[72%_50%]'
                : 'object-top'
            }`}
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          <span className="px-2.5 py-1 bg-[#5E1624] text-[#FAF7F2] text-[10px] tracking-[0.16em] uppercase font-medium">
            -{product.discount}%
          </span>
          {product.isNew && (
            <span className="px-2.5 py-1 bg-[#FAF7F2]/92 text-[#2A1719] text-[10px] tracking-[0.16em] uppercase font-medium border border-[#C5A059]/40">
              New
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 cursor-pointer shadow-sm ${
              wishlisted
                ? 'bg-[#5E1624] border-[#5E1624] text-[#FAF7F2]'
                : 'bg-[#FAF7F2]/90 border-[#E2D8C8] text-[#2A1719] hover:border-[#5E1624] hover:text-[#5E1624]'
            }`}
          >
            <Heart className="w-4 h-4" strokeWidth={1.7} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#FAF7F2]/90 border border-[#E2D8C8] text-[#2A1719] hover:bg-[#2B0910] hover:border-[#2B0910] hover:text-[#FAF7F2] transition-all duration-200 cursor-pointer shadow-sm opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0"
          >
            <Eye className="w-4 h-4" strokeWidth={1.7} />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="pt-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#9D7A39] font-medium truncate">
            {product.category.replace(' Sarees', '')} &middot; {product.fabric}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-[#5E1624] font-medium shrink-0">
            <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-display text-[19px] leading-snug text-[#2A1719] group-hover:text-[#5E1624] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        {/* Color Swatches */}
        <div className="flex items-center gap-1.5 mt-2">
          {product.colors?.slice(0, 3).map((swatch) => (
            <span
              key={swatch.name}
              title={swatch.name}
              className="w-3 h-3 rounded-full border border-[#C5A059]/50"
              style={{ backgroundColor: swatch.hex }}
            />
          ))}
          <span className="text-[11px] text-[#7D6C66] ml-1">({product.reviewCount} reviews)</span>
        </div>

        {/* Price Row */}
        <div className="mt-2.5 flex items-baseline gap-2.5">
          <span className="text-[15px] font-semibold text-[#5E1624]">
            {formatPrice(product.price)}
          </span>
          <span className="text-[12px] text-[#8E7D74] line-through">
            {formatPrice(product.originalPrice)}
          </span>
          <span className="text-[11px] text-[#9D7A39] font-medium">
            {product.discount}% off
          </span>
        </div>
      </div>
    </motion.article>
  );
}
