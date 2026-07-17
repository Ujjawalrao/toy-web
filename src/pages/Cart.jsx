import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import PageTransition from '../components/PageTransition';

export default function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useShop();

  const totalPrice = cart.reduce((total, product) => {
    const value = Number(product.price.replace(/[^0-9]/g, '')) || 0;
    const quantity = product.quantity || 1;
    return total + value * quantity;
  }, 0);

  const totalItems = cart.reduce(
    (total, product) => total + (product.quantity || 1),
    0
  );

  return (
    <>
      <PageTransition />

      <section className="min-h-screen bg-[#f6f6f6] py-4 md:py-8 pb-32 md:pb-8">
        <div className="mx-auto max-w-6xl px-3 sm:px-4">

          {/* Header */}
          <div className="mb-6 flex items-center justify-between">

            <div>
              <h1 className="text-2xl md:text-3xl font-black text-black">
                My Cart
              </h1>

              <p className="mt-1 text-xs md:text-sm text-gray-500">
                {totalItems} items in your cart
              </p>
            </div>

            <button
              onClick={() => navigate('/')}
              className="hidden md:flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-100"
            >
              Continue Shopping
            </button>

          </div>

          {/* EMPTY */}
          {cart.length === 0 ? (
            <div className="rounded-3xl bg-white p-10 text-center shadow-sm">

              <h2 className="text-2xl font-black text-black">
                Your cart is empty
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Add products to continue shopping
              </p>

              <button
                onClick={() => navigate('/')}
                className="mt-5 rounded-xl bg-black px-6 py-3 text-sm text-white font-semibold"
              >
                Continue Shopping
              </button>

            </div>
          ) : (
            <div className="grid gap-5 xl:grid-cols-[1.65fr_0.55fr]">

              {/* LEFT */}
              <div className="space-y-4">

                {cart.map((product) => (

                  <div
                    key={product.id}
                    className="rounded-3xl border border-gray-200 bg-white p-3 md:p-4 shadow-sm"
                  >

                    <div className="flex gap-3 md:gap-4">

                      {/* IMAGE */}
                      <div className="h-24 w-24 md:h-28 md:w-28 flex-shrink-0 overflow-hidden rounded-2xl bg-[#f3f3f3]">

                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-full w-full object-cover"
                        />

                      </div>

                      {/* CONTENT */}
                      <div className="flex flex-1 flex-col justify-between">

                        {/* TOP */}
                        <div className="flex items-start justify-between gap-2">

                          <div>

                            <h2 className="text-sm md:text-lg font-bold leading-tight text-black">
                              {product.name || product.title}
                            </h2>

                            <p className="mt-1 text-xs md:text-sm text-gray-400">
                              {product.category || 'Product'}
                            </p>
                              {product.description && (
                                <p className="mt-2 text-xs text-gray-500 line-clamp-2">
                                  {product.description}
                                </p>
                              )}

                          </div>

                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-black"
                          >
                            <i className="ri-close-line text-lg"></i>
                          </button>

                        </div>

                        {/* BOTTOM */}
                        <div className="mt-3 flex items-center justify-between">

                          {/* PRICE */}
                          <div>

                            <p className="text-[11px] md:text-xs text-gray-400">
                              Price
                            </p>

                            <h3 className="mt-1 text-xl md:text-2xl font-black text-black">

                              ₹
                              {(
                                Number(
                                  product.price.replace(/[^0-9]/g, '')
                                ) || 0
                              ).toLocaleString('en-IN')}

                            </h3>

                          </div>

                          {/* QUANTITY */}
                          <div className="flex items-center gap-2 md:gap-3">

                            <button
                              type="button"
                              onClick={() => decreaseQuantity(product.id)}
                              className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-lg font-medium transition hover:bg-gray-100"
                            >
                              -
                            </button>

                            <span className="min-w-[20px] text-center text-base md:text-lg font-bold text-black">
                              {product.quantity || 1}
                            </span>

                            <button
                              type="button"
                              onClick={() => increaseQuantity(product.id)}
                              className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-xl border border-green-300 bg-green-50 text-lg font-medium text-green-600 transition hover:bg-green-100"
                            >
                              +
                            </button>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

              {/* RIGHT */}
              <div className="hidden xl:block">

                <div className="sticky top-24 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">

                  <h2 className="text-2xl font-black text-black">
                    Summary
                  </h2>

                  <div className="mt-6 space-y-4">

                    <div className="flex items-center justify-between">

                      <span className="text-sm text-gray-500">
                        Total Items
                      </span>

                      <span className="text-lg font-bold text-black">
                        {totalItems}
                      </span>

                    </div>

                    <div className="flex items-center justify-between">

                      <span className="text-sm text-gray-500">
                        Shipping
                      </span>

                      <span className="text-lg font-bold text-black">
                        Free
                      </span>

                    </div>

                    <div className="border-t border-dashed border-gray-200 pt-4">

                      <div className="flex items-center justify-between">

                        <span className="text-base font-semibold text-black">
                          Total
                        </span>

                        <span className="text-3xl font-black text-black">
                          ₹{totalPrice.toLocaleString('en-IN')}
                        </span>

                      </div>

                    </div>

                  </div>

                  <button
                    onClick={() => navigate('/checkout')}
                    className="mt-6 w-full rounded-xl bg-green-500 py-3 text-base font-bold text-white transition hover:bg-green-600"
                  >
                    Checkout Now
                  </button>

                  <button
                    onClick={() => navigate('/')}
                    className="mt-3 w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-black transition hover:bg-gray-100"
                  >
                    Continue Shopping
                  </button>

                </div>

              </div>

            </div>
          )}

        </div>

        {/* MOBILE CHECKOUT */}
        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white p-3 xl:hidden">

            <div className="mb-2 flex items-center justify-between">

              <div>

                <p className="text-[11px] text-gray-400">
                  Total
                </p>

                <h3 className="text-2xl font-black text-black">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </h3>

              </div>

              <div className="text-right">

                <p className="text-[11px] text-gray-400">
                  Items
                </p>

                <p className="text-base font-bold text-black">
                  {totalItems}
                </p>

              </div>

            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full rounded-xl bg-green-500 py-3 text-base font-bold text-white transition hover:bg-green-600"
            >
              Checkout Now
            </button>

          </div>
        )}

      </section>
    </>
  );
}