import React, { Suspense } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';
import AppRoutes from './routes/routes';
import './index.css';
import CustomCursor from './components/CustomCursor.jsx'

// Loading component for Suspense
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin">
      <i className="ri-loader-4-line text-4xl text-black"></i>
    </div>
  </div>
);

function App() {


  // Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

  return (
    <ErrorBoundary>
      
      <ScrollToTop />
      <Navbar />
      <CustomCursor />
      <Suspense fallback={<LoadingFallback />}>
        <AppRoutes />
      </Suspense>
      <Footer />
      <ScrollToTopButton />
    </ErrorBoundary>
  )
}

export default App;
