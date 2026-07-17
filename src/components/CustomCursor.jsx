import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    const moveCursor = (e) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="
        fixed
        top-0
        left-0
        w-5
        h-5
        rounded-full
        bg-white
        pointer-events-none
        z-[9999]
        mix-blend-difference
        -translate-x-1/2
        -translate-y-1/2
        transition-all
        duration-75
      "
    />
  );
};

export default CustomCursor;