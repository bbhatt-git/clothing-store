
import { collection } from "firebase/firestore";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/definitions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { initializeFirebase } from "@/firebase/server";
import { getDocs } from "firebase/firestore";

export const metadata = {
  title: 'Clothing Website',
  description: 'The best clothing in town.',
};

async function getProducts() {
  const { firestore } = initializeFirebase();
  if (!firestore) {
    return [];
  }
  try {
    const productsCollection = collection(firestore, 'products');
    const productSnapshot = await getDocs(productsCollection);
    const productList = productSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];
    return productList;
  } catch (error) {
    console.error("Error fetching products:", error);
    // In a real app, you might want to handle this more gracefully
    return [];
  }
}

export default async function HomePage() {
  const products = await getProducts();
  const isLoading = false; // Data is fetched on the server, so it's never in a loading state on the client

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
                <Link href="/admin">Go to Admin</Link>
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
