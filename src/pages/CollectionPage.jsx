import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import PageTransition from '../components/PageTransition';

const toySectionLabels = {
  'soft-toys': 'Soft Toys',
  'learning-toys': 'Learning Toys',
  'outdoor-toys': 'Outdoor Toys',
};

const toyCategories = [
  { title: 'All Toys', slug: 'all', path: '/toys' },
  { title: 'Soft Toys', slug: 'soft-toys', path: '/toys/soft-toys' },
  { title: 'Learning Toys', slug: 'learning-toys', path: '/toys/learning-toys' },
  { title: 'Outdoor Toys', slug: 'outdoor-toys', path: '/toys/outdoor-toys' },
];

const diaperCategories = [
  { title: 'All Diapers', slug: 'all', path: '/diapers' },
  { title: 'Newborn (NB)', slug: 'newborn', path: '/diapers/newborn' },
  { title: 'Small (S)', slug: 'small', path: '/diapers/small' },
  { title: 'Medium (M)', slug: 'medium', path: '/diapers/medium' },
  { title: 'Large (L)', slug: 'large', path: '/diapers/large' },
  { title: 'Extra Large (XL)', slug: 'xl', path: '/diapers/xl' },
  { title: 'Premium', slug: 'premium', path: '/diapers/premium' },
];

function formatTitle(value) {
  if (!value) return 'Shop';
  return value
    .replace(/[-_]/g, ' ')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function categoryButtonClasses(active) {
  return active
    ? 'bg-gray-950 text-white shadow-md ring-1 ring-gray-950/10'
    : 'bg-white text-gray-700 ring-1 ring-gray-200/80 hover:bg-gray-50';
}

export default function CollectionPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { products, addToCart, addToWishlist, isInCart, isInWishlist } = useShop();

  const path = pathname.replace(/\\/g, '/');
  const segments = path.split('/').filter(Boolean);

  let title = 'Shop';
  let filtered = [];
  const isToysPage = segments[0] === 'toys';
  const isDiapersPage = segments[0] === 'diapers';
  let activeToySlug = 'all';
  let activeDiaperSlug = 'all';

  if (isDiapersPage) {
    activeDiaperSlug = segments.length === 1 ? 'all' : segments[1];
  }

  if (segments[0] === 'toys' || segments[0] === 'diapers') {
    if (segments.length === 1) {
      title = formatTitle(segments[0]);
      filtered = products.filter((product) => product.category === segments[0]);
    } else {
      const lastSegment = segments[segments.length - 1];
      const exactMatch = products.filter((product) => product.path === path);

      if (exactMatch.length > 0) {
        title = exactMatch[0].name;
        filtered = exactMatch;
      } else if (isToysPage && toySectionLabels[lastSegment]) {
        title = toySectionLabels[lastSegment];
        activeToySlug = lastSegment;
        filtered = products.filter(
          (product) => product.category === 'toys' && product.section === lastSegment,
        );
      } else {
        title = formatTitle(lastSegment);
        filtered = products.filter((product) => product.category === segments[0]);
      }
    }
  } else {
    filtered = products;
    title = 'Shop All';
  }

  const toyCategoryPills = isToysPage ? (
    <div className="mb-5 sm:mb-6 lg:hidden">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
        Categories
      </p>
      <div className="-mx-3 flex snap-x snap-mandatory gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:-mx-4 sm:px-4 [&::-webkit-scrollbar]:hidden">
        {toyCategories.map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => navigate(category.path)}
            className={`snap-start shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${categoryButtonClasses(
              activeToySlug === category.slug,
            )}`}
          >
            {category.title}
          </button>
        ))}
      </div>
    </div>
  ) : null;

  const diaperCategoryPills = isDiapersPage ? (
    <div className="mb-5 sm:mb-6 lg:hidden">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
        Categories
      </p>
      <div className="-mx-3 flex snap-x snap-mandatory gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:-mx-4 sm:px-4 [&::-webkit-scrollbar]:hidden">
        {diaperCategories.map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => navigate(category.path)}
            className={`snap-start shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${categoryButtonClasses(
              activeDiaperSlug === category.slug,
            )}`}
          >
            {category.title}
          </button>
        ))}
      </div>
    </div>
  ) : null;

  const toysDesktopSidebar = isToysPage ? (
    <aside className="hidden h-[80vh] self-start lg:sticky lg:top-24 lg:block">
      <div className="h-[80vh] max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-black">Categories</h2>
        <div className="space-y-2 pr-1">
          {toyCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => navigate(category.path)}
              className={`w-full rounded-2xl px-4 py-3.5 text-left text-sm font-semibold transition ${activeToySlug === category.slug
                ? 'bg-gray-950 text-white shadow-lg'
                : 'bg-[#f7f7f7] text-gray-700 hover:bg-gray-100'
                }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>
    </aside>
  ) : null;

  const diapersDesktopSidebar = isDiapersPage ? (
    <aside className="hidden h-[80vh] self-start lg:sticky lg:top-24 lg:block">
      <div className="h-[80vh] max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-black">Categories</h2>
        <div className="space-y-2 pr-1">
          {diaperCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => navigate(category.path)}
              className={`w-full rounded-2xl px-4 py-3.5 text-left text-sm font-semibold transition ${activeDiaperSlug === category.slug
                ? 'bg-gray-950 text-white shadow-lg'
                : 'bg-[#f7f7f7] text-gray-700 hover:bg-gray-100'
                }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>
    </aside>
  ) : null;

  const hasCategoryAside = isToysPage || isDiapersPage;

  const productGridClass = hasCategoryAside
    ? 'grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 min-[480px]:gap-4 lg:grid-cols-2 lg:gap-5 xl:grid-cols-3 2xl:grid-cols-4'
    : 'grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 min-[480px]:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4';

  return (
    <>
      <PageTransition />
      <section className="min-h-screen bg-[#f8f8f8] pb-10 pt-4 sm:pb-12 sm:pt-24 lg:pb-12 lg:pt-2">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 ">
          {toyCategoryPills}
          {diaperCategoryPills}

          <div
            className={`grid gap-5 sm:gap-6 lg:gap-10 ${hasCategoryAside ? 'lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)]' : ''
              } `}
          >
            {toysDesktopSidebar}
            {diapersDesktopSidebar}

            <div className="min-w-0 ">
              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm sm:rounded-3xl sm:p-12">
                  <h2 className="mb-2 text-xl font-bold text-black sm:text-3xl">No products found</h2>
                  <p className="text-sm text-gray-500 sm:text-base">
                    Try another category or return to the homepage.
                  </p>
                </div>
              ) : (
                <div className={productGridClass}>
                  {filtered.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      onAddToCart={() => addToCart(product)}
                      onBuyNow={() => {
                        addToCart(product);
                        navigate('/cart');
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
          </div>
        </div>
      </section>
    </>
  );
}
