'use client';
import { FirebaseClientProvider } from '@/firebase';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export function LayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </FirebaseClientProvider>
  );
}
