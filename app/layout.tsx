import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Inter, Playfair_Display } from 'next/font/google';
import { cn } from '@/lib/utils';
import type { Metadata } from 'next';
import { LayoutClient } from '@/components/layout-client';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});


export const metadata: Metadata = {
  title: 'Clothing Store - Premium Apparel & Timeless Style',
  description: 'Discover high-quality, stylish apparel for every occasion. We believe in fashion that is timeless, sustainable, and accessible to everyone.',
  keywords: ['clothing', 'apparel', 'fashion', 'sustainable fashion', 'online store'],
  openGraph: {
    title: 'Clothing Store - Premium Apparel & Timeless Style',
    description: 'Discover high-quality, stylish apparel for every occasion.',
    url: 'https://your-website-url.com', // Replace with your actual domain
    siteName: 'Clothing Store',
    images: [
      {
        url: 'https://your-website-url.com/og-image.jpg', // Replace with a link to a great OG image
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
   twitter: {
    card: 'summary_large_image',
    title: 'Clothing Store - Premium Apparel & Timeless Style',
    description: 'Discover high-quality, stylish apparel for every occasion.',
    images: ['https://your-website-url.com/og-image.jpg'], // Replace with your actual domain
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("font-body antialiased min-h-screen flex flex-col", inter.variable, playfairDisplay.variable)}>
        <LayoutClient>{children}</LayoutClient>
        <Toaster />
      </body>
    </html>
  );
}
