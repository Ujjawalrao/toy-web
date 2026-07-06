import { useEffect, useState } from 'react';

const SHOW_AFTER_PX = 320;

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black
         text-white shadow-lg shadow-black/25 ring-1 ring-gray/20 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-white/35 hover:bg-white/18 hover:shadow-black/35 focus-visible:ring-2 focus-visible:ring-sky-400/80 focus-visible:outline-none sm:bottom-8 sm:right-6 ${
        visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <i className="ri-arrow-up-double-fill text-2xl leading-none text-sky-200 drop-shadow-[0_0_8px_rgba(56,189,248,0.35)]" aria-hidden />
    </button>
  );
}
