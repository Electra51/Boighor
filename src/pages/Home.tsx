import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Banner from '../components/ui/Banner';
import { usePageTitle } from '../lib/usePageTitle';
import ResentlyAdded from './ResentlyAdded';

const PopularAutor = lazy(() => import('../components/ui/PopularAutor'));

function AuthorsFallback() {
  return (
    <div className="animate-pulse">
      <div className="mb-8 space-y-3">
        <div className="h-5 w-32 rounded-full bg-blue-gray-100" />
        <div className="h-8 w-56 rounded-full bg-blue-gray-100" />
        <div className="h-4 w-72 rounded-full bg-blue-gray-100" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-56 rounded-2xl bg-blue-gray-100" />
        ))}
      </div>
    </div>
  );
}

function DeferredPopularAutor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    const node = containerRef.current;
    if (!node) return;

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={containerRef}>
      {shouldLoad ? (
        <Suspense fallback={<AuthorsFallback />}>
          <PopularAutor />
        </Suspense>
      ) : (
        <AuthorsFallback />
      )}
    </div>
  );
}

export default function Home() {
  usePageTitle();

  return (
    <div className="px-4 pb-16 lg:px-8">
      <Banner />
      <div className="mt-20">
        <ResentlyAdded />
      </div>
      <div className="mt-20">
        <DeferredPopularAutor />
      </div>
    </div>
  );
}
