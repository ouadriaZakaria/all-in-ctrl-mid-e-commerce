import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

interface EcommerceLayoutProps {
  children: React.ReactNode;
}

export function EcommerceLayout({ children }: EcommerceLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
