import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import PageTransition from '../components/PageTransition';

export default function WishList() {
  const navigate = useNavigate();

  const {
    wishlist,
    removeFromWishlist,
    addToCart,
    isInCart,
  } = useShop();

  return (
    <>
      <PageTransition />

      <section className="min-h-screen bg-[#f6f6f6] py-4 md:py-8">

        <div className="mx-auto max-w-6xl px-3 sm:px-4">

          {/* Header */}
          <div className="mb-6 flex items-center justify-between">

            <div>
              <h1 className="text-2xl md:text-3xl font-black text-black">
                My Wishlist
              </h1>

              <p className="mt-1 text-xs md:text-sm text-gray-500">
                {wishlist.length} saved products
              </p>
            </div>

            <button
              onClick={() => navigate('/cart')}
              className="hidden md:flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-100"
            >
              <i className="ri-shopping-bag-line"></i>
              View Cart
            </button>

          </div>

          {/* EMPTY */}
          {wishlist.length === 0 ? (
            <div className="rounded-3xl bg-white p-10 text-center shadow-sm">

              <h2 className="text-2xl font-black text-black">
                Your wishlist is empty
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Save products to buy later
              </p>

              <button
                onClick={() => navigate('/')}
                className="mt-5 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white"
              >
                Continue Shopping
              </button>

            </div>
          ) : (

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

              {wishlist.map((product) => (

                <div
                  key={product.id}
                  className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >

                  {/* IMAGE */}
                  <div
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="relative aspect-square cursor-pointer overflow-hidden bg-[#f4f4f4]"
                  >

                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />

                    {/* REMOVE */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(product.id);
                      }}
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-500 shadow-sm backdrop-blur transition hover:text-black"
                    >
                      <i className="ri-close-line text-lg"></i>
                    </button>

                  </div>

                  {/* CONTENT */}
                  <div className="p-3">

                    <h2 className="line-clamp-1 text-sm md:text-base font-bold text-black">
                      {product.name || product.title}
                    </h2>

                    <p className="mt-1 text-xs text-gray-400">
                      {product.category || 'Product'}
                    </p>
                      {product.description && (
                        <p className="mt-2 text-xs text-gray-500 line-clamp-2">
                          {product.description}
                        </p>
                      )}

                    {/* PRICE */}
                    <div className="mt-3 flex items-center justify-between">

                      <h3 className="text-lg md:text-xl font-black text-black">

                        ₹
                        {(
                          Number(
                            product.price.replace(/[^0-9]/g, '')
                          ) || 0
                        ).toLocaleString('en-IN')}

                      </h3>

                      {isInCart(product.id) && (
                        <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-600">
                          In Cart
                        </span>
                      )}

                    </div>

                    {/* ACTIONS */}
                    <div className="mt-3 flex gap-2">

                      <button
                        onClick={() => addToCart(product)}
                        className="flex-1 rounded-xl bg-black py-2 text-xs md:text-sm font-semibold text-white transition hover:bg-gray-800"
                      >
                        Add To Cart
                      </button>

                      <button
                        onClick={() => {
                          addToCart(product);
                          navigate('/cart');
                        }}
                        className="rounded-xl border border-gray-200 px-3 py-2 text-xs md:text-sm font-semibold text-black transition hover:bg-gray-100"
                      >
                        Buy
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </section>
    </>
  );
}