import React from "react";

function ToysMarquee() {
  return (
    <section className="w-full overflow-hidden border-y border-white/10 bg-zinc-950 py-4 sm:py-5">

      <div className="flex whitespace-nowrap animate-marquee">

        {/* Repeated Items */}
        {[...Array(2)].map((_, index) => (
          <div
            key={index}
            className="flex items-center"
          >

            <div className="flex items-center gap-4 mx-8">
              <i className="ri-bear-smile-fill text-white text-3xl"></i>

              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-wide">
                Cute Toys
              </h2>
            </div>

            <div className="w-4 h-4 rounded-full bg-white"></div>

            <div className="flex items-center gap-4 mx-8">
              <i className="ri-gamepad-line text-white text-3xl"></i>

              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-wide">
                Fun Games
              </h2>
            </div>

            <div className="w-4 h-4 rounded-full bg-white"></div>

            <div className="flex items-center gap-4 mx-8">
              <i className="ri-rocket-line text-white text-3xl"></i>

              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-wide">
                Kids Collection
              </h2>
            </div>

            <div className="w-4 h-4 rounded-full bg-white"></div>

            <div className="flex items-center gap-4 mx-8">
              <i className="ri-gift-line text-white text-3xl"></i>

              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-wide">
                Best Selling Toys
              </h2>
            </div>

          </div>
        ))}

      </div>

      {/* Tailwind Custom Animation */}
      <style>
        {`
          @keyframes marquee {
            0% {
              transform: translateX(0%);
            }

            100% {
              transform: translateX(-50%);
            }
          }

          .animate-marquee {
            width: max-content;
            animation: marquee 18s linear infinite;
          }
        `}
      </style>

    </section>
  );
}

export default ToysMarquee;