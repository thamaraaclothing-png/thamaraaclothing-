import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/sarees';

export default function WishlistPage() {
  const { wishlistProducts, toggleWishlist, addToCart } = useStore();

  return (
    <div className="bg-[#FAF7F2] min-h-[68vh] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-10 pb-6 border-b border-[#E2D8C8]">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#9D7A39] font-semibold">
            Saved Curations
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#2A1719] font-medium mt-1">
            Your Wishlist ({wishlistProducts.length})
          </h1>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="py-20 text-center bg-[#F4EFE6] border border-[#E2D8C8] px-6">
            <div className="w-16 h-16 rounded-full border border-[#C5A059]/50 bg-[#FAF7F2] flex items-center justify-center text-[#5E1624] mx-auto mb-5">
              <Heart className="w-7 h-7" strokeWidth={1.4} />
            </div>
            <h2 className="font-display text-3xl text-[#2A1719]">No saved sarees yet</h2>
            <p className="text-sm text-[#6B5B58] mt-2 max-w-md mx-auto">
              Tap the heart icon on any saree to preserve your favorite drapes here for later.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-block px-8 py-3.5 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-semibold hover:bg-[#420D18]"
            >
              Browse Sarees
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-[#FAF7F2] border border-[#E2D8C8] flex flex-col"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3]">
                  <Link to={`/product/${product.slug}`} className="block w-full h-full">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Remove from wishlist"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF7F2]/92 border border-[#E2D8C8] flex items-center justify-center text-[#5E1624] hover:bg-[#5E1624] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#9D7A39]">
                    {product.category}
                  </span>
                  <Link
                    to={`/product/${product.slug}`}
                    className="font-display text-xl text-[#2A1719] hover:text-[#5E1624] line-clamp-1 mt-1"
                  >
                    {product.name}
                  </Link>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-sm font-semibold text-[#5E1624]">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-[#8E7D74] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, 1, product.colors?.[0]?.name);
                      toggleWishlist(product);
                    }}
                    className="mt-4 w-full py-2.5 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[10px] uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
