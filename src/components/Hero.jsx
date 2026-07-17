import { useEffect, useRef, useState } from "react";
import { useNavigate } from 'react-router-dom';

function Hero() {
  const heroSliderRef = useRef(null);
  const intervalRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const slider = heroSliderRef.current;

    if (!slider) return;

    let currentIndex = 0;

    const startSlider = () => {
      intervalRef.current = setInterval(() => {
        if (isHovered) return;

        const cards = slider.querySelectorAll(".hero-card");

        if (!cards.length) return;

        currentIndex++;

        const isDesktop = window.innerWidth >= 1024;

        // DESKTOP → SHOW 2 CARDS
        if (isDesktop) {
          if (currentIndex >= cards.length - 1) {
            currentIndex = 0;
          }
        } else {
          // MOBILE → SHOW 1 CARD
          if (currentIndex >= cards.length) {
            currentIndex = 0;
          }
        }

        slider.scrollTo({
          left: cards[currentIndex].offsetLeft,
          behavior: "smooth",
        });
      }, 3000);
    };

    startSlider();

    return () => clearInterval(intervalRef.current);
  }, [isHovered]);

  return (
    <>
      {/* HERO */}
      <section className="pt-4 md:px-8 md:pt-6 overflow-hidden max-w-7xl mx-auto">

{/* slider bottom */}
        <div
          ref={heroSliderRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="hero-scrollbar flex gap-5 overflow-x-auto scroll-smooth pb-2"
        >

          {/* CARD 1 */}
          <div className="hero-card relative flex-shrink-0 w-[92%] sm:w-[70%] lg:w-[48.7%] h-[320px] sm:h-[360px] lg:h-[420px] overflow-hidden bg-black">

            <img
              src="https://i.pinimg.com/736x/c2/34/9e/c2349ec93b9f1cef87756cf1bfc29802.jpg"
              alt=""
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute bottom-0 left-0 z-10 w-full p-5 sm:p-6 lg:p-8">

              <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
                Premium
                <br />
                Kids Toys
              </h1>

              <button
                onClick={() => navigate('/toys')}
                className="mt-5 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-black transition hover:bg-gray-200 cursor-pointer"
              >
                Shop Toys
              </button>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="hero-card relative flex-shrink-0 w-[92%] sm:w-[70%] lg:w-[48.7%] h-[320px] sm:h-[360px] lg:h-[420px] overflow-hidden bg-black">

            <img
              src="https://i.pinimg.com/736x/90/5b/e7/905be79a1ef899c4adb69bbc8c78ae9c.jpg"
              alt=""
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute bottom-0 left-0 z-10 w-full p-5 sm:p-6 lg:p-8">

              <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
                Soft & Safe
                <br />
                Baby Diapers
              </h1>

              <button
                onClick={() => navigate('/diapers')}
                className="mt-5 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-black transition hover:bg-gray-200 cursor-pointer"
              >
                Shop Diapers
              </button>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="hero-card relative flex-shrink-0 w-[92%] sm:w-[70%] lg:w-[48.7%] h-[320px] sm:h-[360px] lg:h-[420px] overflow-hidden bg-black">

            <img
              src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute bottom-0 left-0 z-10 w-full p-5 sm:p-6 lg:p-8">

              <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
                Smart
                <br />
                Kids Games
              </h1>

              <button
                onClick={() => navigate('/toys')}
                className="mt-5 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-black transition hover:bg-gray-200 cursor-pointer"
              >
                Explore
              </button>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="hero-card relative flex-shrink-0 w-[92%] sm:w-[70%] lg:w-[48.7%] h-[320px] sm:h-[360px] lg:h-[420px] overflow-hidden bg-black">

            <img
              src="https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute bottom-0 left-0 z-10 w-full p-5 sm:p-6 lg:p-8">

              <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
                Baby
                <br />
                Clothing
              </h1>

              <button
                onClick={() => navigate('/toys')}
                className="mt-5 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-black transition hover:bg-gray-200 cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* CUSTOM SCROLLBAR */}
      <style>
        {`
          .hero-scrollbar::-webkit-scrollbar {
            height: 5px;
          }

          .hero-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }

          .hero-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(255,255,255,0.25);
            border-radius: 999px;
          }

          .hero-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(255,255,255,0.45);
          }

          .hero-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: rgba(255,255,255,0.25) transparent;
          }
        `}
      </style>
    </>
  );
}

export default Hero;