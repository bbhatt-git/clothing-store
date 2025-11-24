import { collection, getDocs } from "firebase/firestore";
import type { Product } from "@/lib/definitions";
import { initializeFirebase } from "@/firebase/server";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ProductTabs } from "@/components/product-tabs";

async function getProducts(): Promise<Product[]> {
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
    return [];
  }
}

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-16">
        <h1 className="text-5xl font-extrabold tracking-tight font-headline lg:text-7xl">
          Elevate Your Style
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          Discover our curated collection of premium apparel. Unmatched quality, unbeatable style.
        </p>
        <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
                <Link href="/shop">Shop Now</Link>
            </Button>
             <Button asChild size="lg" variant="outline">
                <Link href="/about">Learn More</Link>
            </Button>
        </div>
      </section>

      {products.length === 0 ? (
        <section className="text-center py-16">
          <h2 className="text-2xl font-semibold mb-2">No Products Yet</h2>
          <p className="text-muted-foreground mb-4">Check back soon or visit the admin dashboard to add new products.</p>
          <Button asChild>
            <Link href="/admin">Go to Admin</Link>
          </Button>
        </section>
      ) : (
        <section>
          <h2 className="text-3xl font-bold text-center mb-8 font-headline">Featured Products</h2>
          <ProductTabs products={products} />
        </section>
      )}
    </div>
  );
}
