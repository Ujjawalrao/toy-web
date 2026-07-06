import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scroll viewport to top on every route change; disable browser scroll restoration on SPA reload/navigation. */
export default function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
}
