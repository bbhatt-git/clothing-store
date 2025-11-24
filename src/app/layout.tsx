'use client';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase';
import Link from "next/link";
import { ShoppingCart, User, LogOut, LogIn, Github, Linkedin, Twitter, Mail, MapPin, ArrowUpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons";
import { useAuth, useUser } from "@/firebase";

function Header() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogout = () => {
    if (auth) {
      auth.signOut();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6 w-6 text-primary" />
          <span className="font-bold inline-block">clothing store</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                <span className="sr-only">Shopping Cart</span>
              </Link>
            </Button>
            {!isUserLoading && user ? (
              <>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/account/orders">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Account</span>
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={handleLogout}>
                   <LogOut className="h-5 w-5" />
                   <span className="sr-only">Logout</span>
                </Button>
              </>
            ) : (
               <>
                <Button variant="ghost" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                 <Button asChild>
                   <Link href="/signup">Sign Up</Link>
                </Button>
               </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
             <Link href="/" className="flex items-center space-x-2">
                <Logo className="h-8 w-8 text-primary" />
                <span className="font-extrabold text-xl inline-block">clothing store</span>
            </Link>
            <p className="text-muted-foreground">
              Turning ideas into real-world solutions. Dedicated to building clean, accessible, and high-performance web applications.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Shop</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Categories</h4>
             <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">T-Shirts</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Jeans</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Jackets</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Accessories</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <div className="space-y-2">
               <a href="mailto:hello@acmewear.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                <Mail className="h-5 w-5" />
                hello@clothingstore.com
              </a>
               <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5" />
                Kanchanpur, Nepal
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-6 px-4 md:px-6 flex items-center justify-between">
           <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} clothing store. All rights reserved.</p>
           <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer"><Github className="h-5 w-5"/></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5"/></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer"><Twitter className="h-5 w-5"/></a>
              </Button>
              <Button variant="ghost" size="icon" onClick={scrollToTop}>
                <ArrowUpCircle className="h-5 w-5"/>
              </Button>
           </div>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Clothing Website</title>
        <meta name="description" content="The best clothing in town." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <FirebaseClientProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
