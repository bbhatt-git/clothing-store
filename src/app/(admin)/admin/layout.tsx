'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import {
  Home,
  Package,
  ShoppingCart,
  PanelLeft,
  LogOut,
} from 'lucide-react';
import { useAuth, useUser, useFirestore } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const AdminNav = () => {
    const pathname = usePathname();
    const navItems = [
        { href: "/admin", label: "Dashboard", icon: Home },
        { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
        { href: "/admin/products", label: "Products", icon: Package },
    ];
    return (
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                    <Link
                        key={href}
                        href={href}
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                            isActive && "bg-muted text-primary"
                        )}
                    >
                        <Icon className="h-4 w-4" />
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (isUserLoading) return; 

    if (!user) {
      router.replace('/admin/login');
      return;
    }

    const checkAdmin = async () => {
      if (firestore && user) {
        try {
            const adminRef = doc(firestore, "roles_admin", user.uid);
            const adminDoc = await getDoc(adminRef);
            if (!adminDoc.exists()) {
              toast({
                variant: "destructive",
                title: "Access Denied",
                description: "You do not have administrative privileges.",
              });
              if(auth) {
                await auth.signOut();
              }
              router.replace('/admin/login');
            }
        } catch (error) {
            console.error("Error checking admin status:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not verify admin status.",
            });
            if (auth) {
                await auth.signOut();
            }
            router.replace('/admin/login');
        }
      }
    };

    checkAdmin();
  }, [user, isUserLoading, router, firestore, auth, toast]);

  if (isUserLoading || !user) {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <p>Loading...</p>
        </div>
    );
  }

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
    }
    router.push('/');
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-16 items-center border-b px-4 lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Logo className="h-6 w-6 text-primary" />
              <span className="">ACME Wear Admin</span>
            </Link>
          </div>
          <div className="flex-1">
           <AdminNav />
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-16 items-center gap-4 border-b bg-muted/40 px-4 lg:px-6 md:justify-end">
           <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <SheetHeader>
                <SheetTitle className="sr-only">Admin Menu</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-lg font-semibold mb-4"
                >
                  <Logo className="h-6 w-6 text-primary" />
                  <span className="">ACME Wear Admin</span>
                </Link>
                <AdminNav />
              </nav>
            </SheetContent>
          </Sheet>
          <Button onClick={handleLogout} variant="ghost" size="icon">
              <LogOut className="h-5 w-5" />
              <span className="sr-only">Logout</span>
          </Button>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-secondary/40">
          {children}
        </main>
      </div>
    </div>
  );
}
