'use client';

import { usePathname } from 'next/navigation';
import Navigation from '../features/Navigation';
import Footer from '../features/Footer';

export default function V1Chrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isV2 = pathname?.startsWith('/v2');

  if (isV2) {
    // For v2 routes, render children directly without v1 header/footer
    return <>{children}</>;
  }

  // For v1 routes, render with the navigation and footer
  return (
    <div className="w-full grid">
      <Navigation />
      <main id="pages">{children}</main>
      <Footer />
    </div>
  );
}
