'use client';
import Link from "next/link";
import { ArrowUpCircle, Github, Linkedin, Twitter, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
             <Link href="/" className="flex items-center space-x-2">
                <span className="font-extrabold text-xl inline-block">Clothing Store</span>
            </Link>
            <p className="text-muted-foreground">
              Turning ideas into real-world solutions. Dedicated to building clean, accessible, and high-performance web applications.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/shop" className="text-muted-foreground hover:text-primary">Shop</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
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
               <a href="mailto:hello@clothingstore.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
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
           <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Clothing Store. All rights reserved.</p>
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
