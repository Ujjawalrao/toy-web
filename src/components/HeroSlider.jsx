import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import banner1 from "../assets/homebanner/banner1.png";
import banner2 from "../assets/homebanner/banner2.png";
import banner3 from "../assets/homebanner/banner3.png";

function HeroSlider() {

  const slides = [

    {
      id: 1,
      image: banner1,
      title: "Welcome To ASHI Foundation",
      desc: "Providing care, support, and peaceful living for senior citizens.",
    },

    {
      id: 2,
      image: banner2,
      title: "Comfort & Happiness",
      desc: "Creating a safe and loving environment for every resident.",
    },

    {
      id: 3,
      image: banner3,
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