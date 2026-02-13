import { useEffect, useState, lazy, Suspense } from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import { Skeleton } from '@/components/ui/skeleton';
import { useTheme } from './hooks/useTheme';

// Lazy load heavy components for better performance
const Feed = lazy(() => import('./sections/Feed'));
const Events = lazy(() => import('./sections/Events'));
const Features = lazy(() => import('./sections/Features'));
const Stats = lazy(() => import('./sections/Stats'));
const Testimonials = lazy(() => import('./sections/Testimonials'));
const Download = lazy(() => import('./sections/Download'));
const Articles = lazy(() => import('./sections/Articles'));
const FAQ = lazy(() => import('./sections/FAQ'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

function LoadingFallback() {
  return (
    <div className="py-24 flex items-center justify-center">
      <div className="space-y-4 w-full max-w-md px-4">
        <Skeleton className="h-8 w-3/4 mx-auto" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6 mx-auto" />
      </div>
    </div>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen bg-white dark:bg-[#0a0a0a] overflow-x-hidden transition-colors duration-300`}>
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <Suspense fallback={<LoadingFallback />}>
          <Feed />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Events />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Features />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Stats />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Download />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Articles />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <FAQ />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
