import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import PageTransition from '../components/PageTransition';
import Hero from '../components/Hero';
import HeroSlider from '../components/HeroSlider';
import { useState } from 'react';

const toyCategories = [
  {
    title: 'Soft Toys',
    image:
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Remote Cars',
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Building Blocks',
    image:
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Learning Toys',
    image:
      'https://images.unsplash.com/photo-1535572290543-960a8046f5af?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Toy Bikes',
    image:
      'https://images.unsplash.com/photo-1558060370-d644479cb6f7?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Super Heroes',
    image:
      'https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?q=80&w=900&auto=format&fit=crop',
  },
];

const diaperCategories = [
  {
    title: 'New Born Diapers',
    image:
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Premium Baby Care',
    image:
      'https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=900&auto=format&fit=crop',
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-7xl ${className}`}>
      {children}
    </div>
  );
}

function ProductCard({ item, onAddToCart, onView }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group overflow-hidden border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
    >
      <div className="relative overflow-hidden bg-[#f6f6f6]">

        <img
          src={item.image}
          alt={item.name}
          className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {item.badge && (
          <span className="absolute left-3 top-3 bg-black px-3 py-1 text-[11px] font-semibold text-white">
            {item.badge}
          </span>
        )}

      </div>

      <div className="p-4">

        {/* <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
          {item.category}
        </p> */}

        <h3 className="mt-2 line-clamp-1 text-sm font-bold text-black md:text-base">
          {item.name}
        </h3>

        {/* <p className="mt-2 line-clamp-2 text-xs leading-6 text-gray-500 md:text-sm">
          {item.description}
        </p> */}

        {/* <div className="mt-3 flex items-center gap-1">
          <div className="text-yellow-500">
            ★★★★★
          </div>

          <span className="text-xs text-gray-500">
            ({item.reviews || 24})
          </span>
        </div> */}
{/* 
        <div className="mt-4 flex items-end gap-2">

          <p className="text-xl font-black text-black">
            {item.price}
          </p>

          {item.oldPrice && (
            <p className="text-sm text-gray-400 line-through">
              {item.oldPrice}
            </p>
          )}

        </div> */}

        <div className="mt-5 flex gap-2">

          <button
            onClick={onAddToCart}
            className="flex h-10 w-10 items-center justify-center rounded-md bg-black text-white transition duration-300 hover:bg-gray-800 cursg"
            aria-label="Add to cart"
          >
            <i className="ri-shopping-cart-line text-lg"></i>
          </button>

          <button
            onClick={onView}
            className="flex-1 border border-gray-200 px-4 py-3 text-xs font-semibold text-black transition hover:bg-gray-100 cursor-pointer"
          >
            View
          </button>

        </div>

      </div>
    </motion.div>
  );
}

function SectionTitle({ title, subtitle, onViewAll }) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          {subtitle}
        </p>

        <h2 className="mt-2 text-2xl font-bold text-black md:text-3xl">
          {title}
        </h2>
      </div>

      {onViewAll && (
        <button
          onClick={onViewAll}
          className="text-sm font-semibold text-black transition hover:opacity-70 cursor-pointer"
        >
          View All <i className="ri-corner-right-up-line"></i>
        </button>
      )}
    </div>
  );
}

function Home() {

  const { products, addToCart } = useShop();
  const navigate = useNavigate();

  const [isPaused, setIsPaused] = useState(false);

  return (
    <>
      <PageTransition />


      <main className="min-h-screen overflow-hidden bg-[#f5f5f5]">
        <HeroSlider />

                {/* FEATURED PRODUCTS */}
        <section className="px-4 pb-12">

          <Container>

            <SectionTitle title="Featured Products" subtitle="" onViewAll={() => navigate('/toys')} />

            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

              {products.slice(0, 8).map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onAddToCart={() => addToCart(item)}
                  onView={() => navigate(`/product/${item.id}`)}
                />
              ))}

            </div>

          </Container>

        </section>

           {/*  */}
        <Hero />

        {/* BEST SELLERS */}
        <section className="px-4 pb-12">

          <Container>

            <SectionTitle title="Best Sellers" subtitle="" onViewAll={() => navigate('/toys')} />

            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

              {products.slice(2, 10).map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onAddToCart={() => addToCart(item)}
                  onView={() => navigate(`/product/${item.id}`)}
                />
              ))}

            </div>

          </Container>

        </section>
     

        {/* TOY CATEGORY */}
        <section className="overflow-hidden px-4 py-12">

          <Container>

            <SectionTitle title="Toy Categories" subtitle="" />

            <div className="relative overflow-hidden">

              <motion.div
                animate={
                  isPaused
                    ? {}
                    : {
                      x: ['0%', '-50%'],
                    }
                }
                transition={{
                  duration: 20,
                  ease: 'linear',
                  repeat: Infinity,
                }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="flex w-max gap-5"
              >

                {[...toyCategories, ...toyCategories].map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -3 }}
                    className="group w-[180px] shrink-0 border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
                    onClick={() => navigate('/toys')}
                  >

                    <div className="overflow-hidden">

                      <img
                        src={item.image}
                        alt=""
                        className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                    </div>

                    <h3 className="mt-3 text-center text-sm font-semibold text-black md:text-base">
                      {item.title}
                    </h3>

                  </motion.div>
                ))}

              </motion.div>

            </div>

          </Container>

        </section>

        {/* DIAPER */}
        <section className="px-4 pb-12">

          <Container>

            <SectionTitle title="Diaper Categories" subtitle="" />

            <div className="grid gap-5 md:grid-cols-2">

              {diaperCategories.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="overflow-hidden border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
                >

                  <div className="grid md:grid-cols-2">

                    <div className="overflow-hidden">

                      <img
                        src={item.image}
                        alt=""
                        className="h-[260px] w-full object-cover transition duration-700 hover:scale-105"
                      />

                    </div>

                    <div className="p-6">

                      <h3 className="text-2xl font-bold text-black">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-gray-600">
                        Premium baby care products with soft materials and trusted comfort.
                      </p>

                      <button onClick={() => navigate('/diapers')} className="mt-5 bg-black px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90">
                        Shop Now
                      </button>

                    </div>

                  </div>

                </motion.div>
              ))}

            </div>

          </Container>

        </section>

        {/* COOL INFINITE BRAND MARQUEE */}

        <section className="relative overflow-hidden bg-black py-6">

          {/* BLUR EFFECT */}

          <div className="absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-black to-transparent"></div>
          <div className="absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-black to-transparent"></div>

          {/* MARQUEE */}

          <motion.div
            animate={{
              x: ['0%', '-50%'],
            }}
            transition={{
              duration: 22,
              ease: 'linear',
              repeat: Infinity,
            }}
            className="flex w-max items-center gap-8"
          >

            {[
              'Pampers',
              'Huggies',
              'MamyPoko',
              'Mee Mee',
              'Chicco',
              'Fisher Price',
              'Lego',
              'Barbie',
              'Hot Wheels',
              'Funskool',
              'Nerf',
              'Babyhug',
              'Johnson’s Baby',
              'Mattel',
              'Disney Toys',

              'Pampers',
              'Huggies',
              'MamyPoko',
              'Mee Mee',
              'Chicco',
              'Fisher Price',
              'Lego',
              'Barbie',
              'Hot Wheels',
              'Funskool',
              'Nerf',
              'Babyhug',
              'Johnson’s Baby',
              'Mattel',
              'Disney Toys',
            ].map((brand, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.08,
                  y: -2,
                }}
                className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md transition duration-300 hover:border-white/30 hover:bg-white/10"
              >

                {/* ICON */}

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black">

                  <i className="ri-shopping-bag-3-line text-lg"></i>

                </div>

                {/* BRAND */}

                <h3 className="whitespace-nowrap text-sm font-semibold tracking-wide text-white md:text-base">
                  {brand}
                </h3>

              </motion.div>
            ))}

          </motion.div>

        </section>

        {/* TOYS PROMO SECTION */}

        <section className="px-4 py-14">

          <Container>

            <div className="grid gap-5 lg:grid-cols-2">

              {/* FUN LEARNING */}

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-[30px] bg-[#fff4e8]"
              >

                {/* GRID BG */}

                <div className="absolute inset-0 opacity-10">
                  <div className="h-full w-full bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),linear-gradient(to_bottom,#00000010_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                </div>

                {/* SHAPES */}

                <div className="absolute -left-10 -top-10 h-44 w-44 rotate-12 rounded-3xl bg-yellow-300"></div>

                <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-pink-300 blur-2xl"></div>

                {/* CONTENT */}

                <div className="relative z-10 flex flex-col justify-between gap-6 p-6 md:flex-row md:items-center md:p-10">

                  {/* TEXT */}

                  <div className="max-w-[260px]">

                    <span className="inline-block rounded-full bg-black px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white">
                      Kids Collection
                    </span>

                    <h2 className="mt-5 text-4xl font-black uppercase leading-none text-black md:text-6xl">
                      Fun
                      <br />
                      Learning
                      <br />
                      Toys
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-gray-700">
                      Educational toys, puzzles and creative games for smart kids.
                    </p>

                    <button onClick={() => navigate('/toys')} className="mt-6 bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">
                      Explore Toys
                    </button>

                  </div>

                  {/* IMAGE */}

                  <div className="relative flex items-end justify-center gap-4">

                    <motion.img
                      whileHover={{ y: -5 }}
                      src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=900&auto=format&fit=crop"
                      alt=""
                      className="h-[260px] w-[160px] rounded-[24px] object-cover shadow-2xl md:h-[320px] md:w-[210px]"
                    />

                    <motion.img
                      whileHover={{ y: -5 }}
                      src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=900&auto=format&fit=crop"
                      alt=""
                      className="mt-12 h-[220px] w-[140px] rounded-[24px] object-cover shadow-2xl md:h-[280px] md:w-[190px]"
                    />

                  </div>

                </div>

              </motion.div>

              {/* SUPER HERO */}

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-[30px] bg-[#edf7ff]"
              >

                {/* BG CIRCLE */}

                <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-200"></div>

                <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-cyan-200 blur-3xl"></div>

                {/* CONTENT */}

                <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-10">

                  <div>

                    <span className="inline-block rounded-full border border-black/10 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-widest text-black">
                      Trending Toys
                    </span>

                    <h2 className="mt-6 text-5xl font-black uppercase leading-none text-black md:text-7xl">
                      Super
                      <br />
                      Hero
                      <br />
                      World
                    </h2>

                    <p className="mt-5 max-w-md text-sm leading-7 text-gray-600">
                      Action figures, remote cars and exciting superhero collections.
                    </p>

                    <button onClick={() => navigate('/toys')} className="mt-6 bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">
                      Shop Collection
                    </button>

                  </div>

                  {/* IMAGE */}

                  <div className="mt-8 flex justify-end">

                    <motion.img
                      whileHover={{ scale: 1.03 }}
                      src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=900&auto=format&fit=crop"
                      alt=""
                      className="h-[250px] w-full max-w-[420px] rounded-[26px] object-cover shadow-2xl"
                    />

                  </div>

                </div>

              </motion.div>

            </div>

          </Container>

        </section>

        {/* NEW ARRIVALS */}

        <section className="px-4 pb-12">

          <Container>

            <SectionTitle title="New Arrivals" subtitle="" onViewAll={() => navigate('/toys')} />

            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

              {products.slice(4, 12).map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onAddToCart={() => addToCart(item)}
                  onView={() => navigate(`/product/${item.id}`)}
                />
              ))}

            </div>

          </Container>

        </section>

        {/* WHAT PEOPLE SAY ABOUT US */}

        <section className="px-4 pb-16">

          <Container>

            <SectionTitle
              title="What People Say About Us"
              subtitle="Customer Reviews"
            />

            {/* MOBILE SCROLL */}

            <div className="overflow-x-auto pb-3 -mx-4 px-4 md:mx-0 md:px-0">

              <div className="flex gap-5 flex-nowrap md:grid md:grid-cols-2 lg:grid-cols-3">

                {[
                  {
                    name: 'Rahul Sharma',
                    review:
                      'Amazing quality products and super fast delivery. My kids loved every toy we ordered.',
                  },
                  {
                    name: 'Priya Verma',
                    review:
                      'Very clean and premium UI experience. The diaper quality is honestly better than many big brands.',
                  },
                  {
                    name: 'Ankit Gupta',
                    review:
                      'Affordable pricing with premium quality products. Customer support was also very helpful.',
                  },
                  {
                    name: 'Rahul Sharma',
                    review:
                      'Amazing quality products and super fast delivery. My kids loved every toy we ordered.',
                  },
                  {
                    name: 'Priya Verma',
                    review:
                      'Very clean and premium UI experience. The diaper quality is honestly better than many big brands.',
                  },
                  {
                    name: 'Ankit Gupta',
                    review:
                      'Affordable pricing with premium quality products. Customer support was also very helpful.',
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="min-w-[260px] border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg md:min-w-0"
                  >

                    <div className="flex items-center gap-1 text-yellow-500">
                      ★★★★★
                    </div>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      "{item.review}"
                    </p>

                    <div className="mt-6 flex items-center gap-3">

                      <div className="flex h-12 w-12 items-center justify-center bg-black text-sm font-bold text-white">
                        {item.name.charAt(0)}
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-black">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-500">
                          Happy Customer
                        </p>
                      </div>

                    </div>

                  </motion.div>
                ))}

              </div>

            </div>

          </Container>

        </section>

      </main>
    </>
  );
}

export default Home;