'use client';
import Link from "next/link";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth, useUser } from "@/firebase";

export function Header() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogout = () => {
    if (auth) {
      auth.signOut();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-4">
        <Link href="/" className="flex items-center gap-2 font-black text-2xl tracking-tighter">
          Clothing Store
        </Link>
        <nav className="ml-auto flex items-center gap-2">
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
    </header>
  );
}
