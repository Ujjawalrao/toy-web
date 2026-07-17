import React from "react";
import { motion } from "framer-motion";

function ProductCard({
  product,
  index,
  onAddToCart,
  onBuyNow,
  onAddToWishlist,
  onView,
  isInCart,
  isInWishlist,
  showActionButtons = true,
}) {
  return (
    <motion.div
      onClick={() => onView?.(product.id)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.24),
      }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -3 }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-lg"
    >

      {/* IMAGE */}

      <div className="relative aspect-[4/4] overflow-hidden bg-gray-50">

        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* TOP */}

        <div className="absolute inset-x-2 top-2 flex items-start justify-between">

          <span className="rounded-full bg-white/95 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-black shadow-sm">
            {product.tag}
          </span>

          <button
            type="button"
            aria-label={
              isInWishlist
                ? "Remove from wishlist"
                : "Add to wishlist"
            }
            onClick={(event) => {
              event.stopPropagation();
              onAddToWishlist?.(product);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-sm transition hover:scale-105"
          >
            <i
              className={`ri-heart-${
                isInWishlist ? "fill" : "line"
              } text-base`}
            />
          </button>

        </div>

      </div>

      {/* CONTENT */}

      <div className="flex flex-1 flex-col p-3 sm:p-4">

        {/* TITLE */}

        <div className="space-y-1">

          <h3 className="line-clamp-1 text-[13px] font-bold text-black sm:text-[15px]">
            {product.name}
          </h3>

          <p className="line-clamp-2 text-[11px] leading-5 text-gray-500 sm:text-[13px]">
            {product.description}
          </p>

        </div>

        {/* PRICE */}

        <div className="mt-3 flex items-end justify-between">

          <div>

            <p className="text-[11px] text-gray-400 line-through">
              {product.oldPrice}
            </p>

            <p className="text-lg font-black text-black sm:text-xl">
              {product.price}
            </p>

          </div>

          <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-[10px] font-medium text-amber-800">

            <i className="ri-star-fill text-amber-500" />

            {product.rating}

          </div>

        </div>

        {/* BUTTONS */}

        {showActionButtons && (
          <div className="mt-4 grid grid-cols-2 gap-2">

            {/* CART */}

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onAddToCart?.(product);
              }}
              className="flex h-10 items-center justify-center gap-2 rounded-lg bg-black text-white transition hover:bg-gray-800"
            >

              <i className="ri-shopping-cart-2-line text-sm" />

              <span className="text-[11px] font-semibold sm:text-xs">
                {isInCart ? "Added" : "Cart"}
              </span>

            </button>

            {/* BUY */}

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();

                if (onBuyNow) {
                  onBuyNow(product);
                } else {
                  onView?.(product.id);
                }
              }}
              className="flex h-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-[11px] font-semibold text-black transition hover:bg-gray-50 sm:text-xs"
            >
              Buy Now
            </button>

          </div>
        )}

      </div>

    </motion.div>
  );
}

export default ProductCard;