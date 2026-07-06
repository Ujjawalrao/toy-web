import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function HeroSlider() {

  const slides = [

    {
      id: 1,
      image:
        "https://i.pinimg.com/736x/14/90/a5/1490a5e9cd1669fb0fb96a33886f4805.jpg",
      title: "Welcome To ASHI Foundation",
      desc: "Providing care, support, and peaceful living for senior citizens.",
    },

    {
      id: 2,
      image:
        "https://i.pinimg.com/1200x/72/0c/74/720c7457a6af70a649613d4b7b549994.jpg",
      title: "Comfort & Happiness",
      desc: "Creating a safe and loving environment for every resident.",
    },

    {
      id: 3,
      image:
        "https://i.pinimg.com/736x/c6/b6/a3/c6b6a36a1a9330f21d28952f35e2398d.jpg",
      title: "Care With Respect",
      desc: "Dedicated support and emotional care for senior citizens.",
    },

  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  /* AUTO SLIDE */

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );

    }, 5000);

    return () => clearInterval(interval);

  }, []);

  /* NEXT */

  const nextSlide = () => {

    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );

  };

  /* PREV */

  const prevSlide = () => {

    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );

  };

  return (

    <section className="relative w-full h-[35vh] lg:h-[70vh] overflow-hidden">

      <AnimatePresence mode="wait">

        <motion.div
          key={slides[currentSlide].id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >

          {/* IMAGE */}

          <img
            src={slides[currentSlide].image}
            alt=""
            className="w-full h-full object-cover"
          />


        </motion.div>

      </AnimatePresence>

      {/* DOTS */}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">

        {slides.map((_, index) => (

          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full duration-300 ${
              currentSlide === index
                ? "w-8 bg-white"
                : "w-3 bg-white/50"
            }`}
          />

        ))}

      </div>

    </section>

  );
}

export default HeroSlider;