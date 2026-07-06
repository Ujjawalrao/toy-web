import { useMemo, useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import ProductCard from "./ProductCard";
import PageTransition from "./PageTransition";
import { filterProductsByQuery } from "../utils/searchProducts";

function ProductCardPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const idParam = searchParams.get("id");
  const qParam = searchParams.get("q") ?? "";

  const { products, addToCart, addToWishlist, isInCart, isInWishlist } = useShop();
  const [localQuery, setLocalQuery] = useState(qParam);

  useEffect(() => {
    setLocalQuery(qParam);
  }, [qParam]);

  const displayedProducts = useMemo(() => {
    if (idParam) {
      const id = Number(idParam);
      if (!Number.isFinite(id)) return [];
      const one = products.find((p) => p.id === id);
      return one ? [one] : [];
    }
    if (qParam.trim()) {
      return filterProductsByQuery(products, qParam);
    }
    return products.slice(0, 4);
  }, [idParam, qParam, products]);

  const mode = idParam ? "id" : qParam.trim() ? "q" : "featured";

  const heading =
    mode === "id" && displayedProducts[0]
      ? displayedProducts[0].name
      : mode === "q"
        ? `Results for “${qParam.trim()}”`
        : "Product cards";

  const subheading =
    mode === "id"
      ? "Selected from search — add to cart or open the full product page."
      : mode === "q"
        ? `${displayedProducts.length} item${displayedProducts.length === 1 ? "" : "s"} found.`
        : "Compact, responsive grid: one column on small phones, two on larger screens, three on large tablets, four on desktop.";

  const runSearch = (e) => {
    e.preventDefault();
    const next = localQuery.trim();
    if (!next) {
      setSearchParams({});
      return;
    }
    setSearchParams({ q: next });
  };

  return (
    <>
      <PageTransition />
      <section className="min-h-screen bg-[#f8f8f8] px-4 pb-16 pt-24 sm:pt-28">
        <div className="mx-auto max-w-7xl">
          <nav
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:mb-8 sm:text-sm"
            aria-label="Breadcrumb"
          >
            <button type="button" onClick={() => navigate("/")} className="hover:text-gray-800">
              Home
            </button>
            <i className="ri-arrow-right-s-line shrink-0" aria-hidden />
            <span className="font-medium text-gray-900">Search</span>
            {(mode === "id" || mode === "q") && (
              <>
                <i className="ri-arrow-right-s-line shrink-0" aria-hidden />
                <span className="font-medium text-gray-900">
                  {mode === "id" ? "Product" : "Results"}
                </span>
              </>
            )}
          </nav>

          <form
            onSubmit={runSearch}
            className="mb-8 flex max-w-xl flex-col gap-3 sm:mb-10 sm:flex-row sm:items-center"
          >
            <div className="flex h-11 flex-1 items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3 shadow-sm">
              <i className="ri-search-line text-lg text-gray-400" aria-hidden />
              <input
                type="search"
                name="q"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Search toys, diapers…"
                autoComplete="off"
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-gray-400"
              />
            </div>
            <button
              type="submit"
              className="h-11 shrink-0 rounded-2xl bg-black px-5 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Search
            </button>
          </form>

          <header className="mb-8 max-w-2xl sm:mb-10">
            <h1 className="text-2xl font-black tracking-tight text-gray-950 sm:text-3xl lg:text-4xl">
              {heading}
            </h1>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">{subheading}</p>
          </header>

          {displayedProducts.length === 0 ? (
            <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm sm:rounded-3xl">
              <p className="text-base font-semibold text-gray-900">No products match this search.</p>
              <p className="mt-2 text-sm text-gray-500">Try another keyword or browse toys and diapers from the menu.</p>
              <button
                type="button"
                onClick={() => {
                  setLocalQuery("");
                  setSearchParams({});
                }}
                className="mt-6 rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 min-[480px]:gap-4 lg:grid-cols-4 lg:gap-5">
              {displayedProducts.map((product, index) => (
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
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ProductCardPage;
