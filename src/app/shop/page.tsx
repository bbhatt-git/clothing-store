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

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline lg:text-5xl">
          Our Collection
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Browse our curated collection of high-quality apparel. Find your next favorite piece.
        </p>
      </section>

      {products.length === 0 ? (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold mb-2">No Products Yet</h2>
          <p className="text-muted-foreground mb-4">Our store is currently empty. Check back soon!</p>
          <Button asChild>
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      ) : (
        <ProductTabs products={products} />
      )}
    </div>
  );
}
