import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import PageTransition from '../components/PageTransition';

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, addToWishlist, isInCart, isInWishlist } = useShop();

  const product = products.find((item) => item.id === String(productId));

  if (!product) {
    return (
      <section className="min-h-screen bg-[#f8f8f8] flex items-center justify-center px-4 py-16">
        <div className="max-w-sm w-full bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">
          <h1 className="text-2xl font-black text-black mb-3">Product not found</h1>
          <p className="text-gray-500 text-sm mb-5">This product no longer exists or the link is invalid.</p>
          <button
            onClick={() => navigate('/')}
            className="px-5 py-2.5 rounded-xl bg-black text-white text-sm font-semibold hover:bg-gray-800 transition"
          >
            Return Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageTransition />
      <section className="min-h-screen bg-[#f8f8f8] py-4">
        <div className="mx-auto max-w-5xl px-3 sm:px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

            {/* ── Image panel ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="relative bg-[#f5f5f5] p-4 sm:p-5"
            >
              {/* tag */}
              <div className="absolute top-4 left-4 z-10 px-4 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-semibold">
                {product.tag}
              </div>

              {/* wishlist icon */}
              <button
                onClick={(e) => { e.stopPropagation(); addToWishlist(product); }}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow hover:scale-105 transition duration-200"
              >
                <i className={`ri-heart-${isInWishlist(product.id) ? 'fill' : 'line'} text-base`}></i>
              </button>

              <img
                src={product.image}
                alt={product.name}
                className="mx-auto w-full rounded-xl object-cover"
                style={{ maxHeight: 420, aspectRatio: '4/5', objectFit: 'cover' }}
              />
            </motion.div>

            {/* ── Info panel ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col gap-5 p-5 sm:p-6 lg:p-8"
            >
              {/* rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-yellow-400 text-sm">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="ri-star-fill"></i>
                  ))}
                </div>
                <p className="text-xs text-gray-500">
                  {product.rating} ({product.reviews} reviews)
                </p>
              </div>

              {/* title + desc */}
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-black mb-2 leading-snug">
                  {product.name}
                </h1>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* price */}
              <div>
                <p className="text-xs text-gray-400 line-through mb-0.5">{product.oldPrice}</p>
                <p className="text-2xl font-bold text-black">{product.price}</p>
              </div>

              {/* divider */}
              <div className="border-t border-gray-100" />

              {/* CTA buttons */}
              <div className="flex flex-col gap-2.5">
                <button
                  onClick={() => addToCart(product)}
                  className="w-full rounded-xl bg-black py-3 text-sm font-semibold text-white hover:bg-gray-900 transition"
                >
                  {isInCart(product.id) ? 'Added to Cart ✓' : 'Add to Cart'}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => addToWishlist(product)}
                    className="w-full rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
                  >
                    {isInWishlist(product.id) ? '♥ Wishlisted' : 'Add to Wishlist'}
                  </button>
                  <button
                    onClick={() => navigate('/wishlist')}
                    className="w-full rounded-xl bg-slate-50 py-2.5 text-sm font-semibold text-black hover:bg-slate-100 transition"
                  >
                    View Wishlist
                  </button>
                </div>
              </div>

              {/* trust chips */}
              <div className="flex flex-wrap items-center gap-2 mt-auto pt-2">
                {[
                  { icon: 'ri-shield-check-line', text: 'BIS Certified' },
                  { icon: 'ri-truck-line',        text: 'Free delivery ₹499+' },
                  { icon: 'ri-exchange-line',     text: '7-day returns' },
                ].map(chip => (
                  <span
                    key={chip.text}
                    className="inline-flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full"
                  >
                    <i className={`${chip.icon} text-sm`}></i>
                    {chip.text}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}