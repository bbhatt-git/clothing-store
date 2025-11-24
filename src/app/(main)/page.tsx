'use client';
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/definitions";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HomePage() {
  const firestore = useFirestore();
  const productsCollection = useMemoFirebase(
    () => (firestore ? collection(firestore, 'products') : null),
    [firestore]
  );
  const { data: products, isLoading } = useCollection<Product>(productsCollection);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline lg:text-5xl">
          Discover Your Style
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Browse our curated collection of high-quality apparel.
        </p>
      </section>

      {isLoading && <div className="text-center">Loading products...</div>}

      {!isLoading && (!products || products.length === 0) ? (
        <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-2">No Products Yet</h2>
            <p className="text-muted-foreground mb-4">Check back soon or visit the admin dashboard to add new products.</p>
            <Button asChild>
                <Link href="/admin/products">Go to Admin</Link>
            </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products && products.map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
        </div>
      )}
    </div>
  );
}
