import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import PageTransition from "../components/PageTransition";

const filters = [
  { id: "all", label: "Everything new" },
  { id: "toys", label: "Toys" },
  { id: "diapers", label: "Diapers" },
];

export default function NewArrivals() {
  const navigate = useNavigate();
  const { products, addToCart, addToWishlist, isInCart, isInWishlist } = useShop();
  const [activeFilter, setActiveFilter] = useState("all");

  const newProducts = useMemo(
    () => products.filter((product) => product.isNewArrival),
    [products],
  );

  const filtered = useMemo(() => {
    if (activeFilter === "all") return newProducts;
    return newProducts.filter((p) => p.category === activeFilter);
  }, [newProducts, activeFilter]);

  const counts = useMemo(() => {
    const toys = newProducts.filter((p) => p.category === "toys").length;
    const diapers = newProducts.filter((p) => p.category === "diapers").length;
    return { all: newProducts.length, toys, diapers };
  }, [newProducts]);

  return (
    <>
      <PageTransition />
      <section className="min-h-screen bg-[#f8f8f8] pb-12 pt-4 sm:pb-14 sm:pt-24 lg:pb-14 lg:pt-6">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <nav
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:mb-8 sm:text-sm"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="transition hover:text-gray-800">
              Home
            </Link>
            <i className="ri-arrow-right-s-line shrink-0 text-gray-400" aria-hidden />
            <span className="font-medium text-gray-900">New arrivals</span>
          </nav>

          <div className="mb-8 overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm ring-1 ring-black/[0.03] sm:mb-10 sm:rounded-3xl sm:p-8 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">Just landed</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
                  New arrivals
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                  Fresh toys and diaper lines we are excited about — same quality bar, updated picks. Filter by aisle or
                  browse the full grid below.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 text-xs text-gray-500 sm:text-sm">
                  <span className="rounded-full bg-[#f8f8f8] px-3 py-1 font-medium text-gray-700 ring-1 ring-gray-200/80">
                    {counts.all} new {counts.all === 1 ? "item" : "items"}
                  </span>
                  <span className="rounded-full px-3 py-1">{counts.toys} toys</span>
                  <span className="text-gray-300">·</span>
                  <span className="rounded-full px-3 py-1">{counts.diapers} diapers</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500 lg:text-right">Filter</p>
                <div className="flex flex-wrap gap-2">
                  {filters.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setActiveFilter(f.id)}
                      className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                        activeFilter === f.id
                          ? "bg-gray-950 text-white shadow-md ring-1 ring-gray-950/10"
                          : "bg-[#f8f8f8] text-gray-700 ring-1 ring-gray-200/80 hover:bg-gray-100"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 sm:justify-end lg:justify-start">
                  <Link
                    to="/toys"
                    className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 transition hover:bg-gray-50 sm:rounded-2xl"
                  >
                    All toys
                  </Link>
                  <Link
                    to="/diapers"
                    className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 transition hover:bg-gray-50 sm:rounded-2xl"
                  >
                    All diapers
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-gray-100 bg-white p-12 text-center shadow-sm sm:rounded-3xl sm:p-16"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-2xl text-gray-500">
                <i className="ri-inbox-line" aria-hidden />
              </div>
              <h2 className="mt-4 text-lg font-bold text-gray-950 sm:text-xl">Nothing new here yet</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
                {activeFilter === "all"
                  ? "Mark products as new in your catalog to fill this page."
                  : `No new ${activeFilter} right now. Try another filter or browse the shop.`}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveFilter("all")}
                  className="rounded-xl bg-gray-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
                >
                  Show all new
                </button>
                <Link
                  to="/toys"
                  className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50"
                >
                  Browse toys
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 min-[480px]:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4"
            >
              {filtered.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onAddToCart={() => addToCart(product)}
                  onBuyNow={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                  onAddToWishlist={() => addToWishlist(product)}
                  isInCart={isInCart(product.id)}
                  isInWishlist={isInWishlist(product.id)}
                  onView={() => navigate(`/product/${product.id}`)}
                />
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
