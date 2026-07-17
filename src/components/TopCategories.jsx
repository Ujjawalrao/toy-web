import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Teddy",
    items: "Soft toys",
    path: "/toys/plushies",
    image:
      "https://i.pinimg.com/736x/c0/91/e3/c091e39eda1e23ea0978de7f44f6ed12.jpg",
    bg: "bg-[#FFF5DB]",
  },
  {
    name: "Cars",
    items: "Outdoor play",
    path: "/toys/cars",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=500&auto=format&fit=crop",
    bg: "bg-[#EEF9E8]",
  },
  {
    name: "Robots",
    items: "STEM picks",
    path: "/toys/stem-toys",
    image:
      "https://images.unsplash.com/photo-1535378620166-273708d44e4c?q=80&w=500&auto=format&fit=crop",
    bg: "bg-[#EAF4FF]",
  },
  {
    name: "Dolls",
    items: "Snuggle friends",
    path: "/toys/teddy-bears",
    image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=500&auto=format&fit=crop",
    bg: "bg-[#FCEBFA]",
  },
  {
    name: "Puzzles",
    items: "Learning",
    path: "/toys/puzzles",
    image:
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=500&auto=format&fit=crop",
    bg: "bg-[#FDF0EC]",
  },
];

export default function TopCategories() {
  const sliderRef = useRef(null);

  // Auto Slide Mobile
  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider || window.innerWidth >= 1024) return;

    let currentIndex = 0;

    const autoSlide = setInterval(() => {
      const cards = slider.children;

      if (!cards.length) return;

      currentIndex++;

      if (currentIndex >= cards.length) {
        currentIndex = 0;
      }

      const card = cards[currentIndex];

      slider.scrollTo({
        left: card.offsetLeft - 16,
        behavior: "smooth",
      });
    }, 2500);

    return () => clearInterval(autoSlide);
  }, []);

  return (
    <section className="w-full bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-3 sm:px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">Browse</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">Top categories</h2>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">Tap a mood — we will drop you in the right toy aisle.</p>
        </div>

        <div className="hidden grid-cols-5 gap-5 lg:grid xl:gap-6">
          {categories.map((category, index) => (
            <Link key={category.path} to={category.path} className="block">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className={`${category.bg} relative cursor-pointer overflow-visible rounded-2xl border border-black/[0.04] pt-20 pb-7 text-center shadow-sm ring-1 ring-black/[0.03] transition-shadow duration-300 hover:shadow-md sm:rounded-3xl sm:pt-24 sm:pb-8`}
              >
                <div className="absolute -top-12 left-1/2 z-20 -translate-x-1/2 sm:-top-14">
                  <div className="h-24 w-24 overflow-hidden rounded-full border-[5px] border-white bg-white shadow-lg sm:h-28 sm:w-28 sm:border-[6px]">
                    <img src={category.image} alt="" className="h-full w-full object-cover" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-950 sm:text-xl">{category.name}</h3>
                <p className="mt-1 text-xs font-medium text-gray-600 sm:text-sm">{category.items}</p>
              </motion.div>
            </Link>
          ))}
        </div>

        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto pb-2 pt-14 [scrollbar-width:none] sm:gap-5 sm:pt-16 lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category, index) => (
            <Link
              key={category.path}
              to={category.path}
              className={`${category.bg} relative min-w-[240px] max-w-[280px] flex-shrink-0 snap-center overflow-visible rounded-2xl border border-black/[0.04] pt-20 pb-7 text-center shadow-md ring-1 ring-black/[0.03] sm:min-w-[260px] sm:rounded-3xl sm:pt-24 sm:pb-8`}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                }}
                viewport={{ once: true }}
                className="contents"
              >
                <div className="absolute -top-12 left-1/2 z-20 -translate-x-1/2 sm:-top-14">
                  <div className="h-24 w-24 overflow-hidden rounded-full border-[5px] border-white bg-white shadow-lg sm:h-28 sm:w-28">
                    <img src={category.image} alt="" className="h-full w-full object-cover" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-950 sm:text-xl">{category.name}</h3>
                <p className="mt-1 text-xs font-medium text-gray-600 sm:text-sm">{category.items}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}