import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function NewArrivals() {
  const { products, addToCart } = useShop();
  const [activeTab, setActiveTab] = useState("toys");

  const toysNew = useMemo(
    () => products.filter((p) => p.category === "toys" && p.isNewArrival).slice(0, 4),
    [products],
  );
  const diapersNew = useMemo(
    () => products.filter((p) => p.category === "diapers" && p.isNewArrival).slice(0, 4),
    [products],
  );

  const list = activeTab === "toys" ? toysNew : diapersNew;

  return (
    <section className="w-full bg-[#f8f8f8] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-4">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">Fresh on the shelf</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">New arrivals</h2>
            <p className="mt-2 max-w-lg text-sm text-gray-600 sm:text-base">
              Flagged new items from your catalog — switch tabs to peek at toys or diapers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("toys")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeTab === "toys"
                  ? "bg-gray-950 text-white shadow-md ring-1 ring-gray-950/10"
                  : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Toys
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("pampers")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeTab === "pampers"
                  ? "bg-gray-950 text-white shadow-md ring-1 ring-gray-950/10"
                  : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Diapers
            </button>
            <Link
              to="/new-arrivals"
              className="text-sm font-semibold text-gray-900 underline-offset-4 hover:underline sm:ml-1"
            >
              View all
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          >
            {list.length === 0 ? (
              <p className="col-span-full rounded-2xl border border-gray-100 bg-white py-12 text-center text-sm text-gray-500 shadow-sm">
                No new arrivals in this category yet.
              </p>
            ) : (
              list.map((item) => (
                <motion.article
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className="group"
                >
                  <Link to={`/product/${item.id}`} className="block">
                    <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm ring-1 ring-black/[0.03] sm:rounded-3xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:aspect-[3/4]"
                      />
                    </div>
                  </Link>

                  <div className="flex items-start justify-between gap-2 pt-4">
                    <Link to={`/product/${item.id}`} className="min-w-0 flex-1">
                      <h3 className="truncate text-base font-semibold text-gray-950">{item.name}</h3>
                      <p className="mt-1 text-sm font-medium text-gray-600">{item.price}</p>
                    </Link>
                    <button
                      type="button"
                      aria-label={`Add ${item.name} to cart`}
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(item);
                      }}
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 transition hover:bg-gray-50"
                    >
                      <Plus size={20} className="transition group-hover:rotate-90" />
                    </button>
                  </div>
                </motion.article>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
