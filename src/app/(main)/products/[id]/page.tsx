'use client';
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc, DocumentReference } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Minus, Plus } from "lucide-react";
import {
  Card,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Product } from "@/lib/definitions";

export default function ProductDetailPage() {
  const { id: productId } = useParams();
  const firestore = useFirestore();

  const productRef = useMemoFirebase(() => {
    if (!firestore || !productId) return null;
    return doc(firestore, 'products', productId as string) as DocumentReference<Product>;
  }, [firestore, productId]);

  const { data: product, isLoading } = useDoc<Product>(productRef);

  if (isLoading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <Card className="overflow-hidden">
          <div className="aspect-[3/4] relative">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint="product image"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </Card>
        
        <div className="flex flex-col h-full">
          <div className="flex-grow">
            <h1 className="text-3xl lg:text-4xl font-bold font-headline mb-2">{product.name}</h1>
            <p className="text-3xl font-bold text-primary mb-4">${product.price.toFixed(2)}</p>
            <p className="text-muted-foreground text-lg leading-relaxed">{product.description}</p>
          </div>
          
          <Separator className="my-8" />

          <div className="flex flex-col gap-4">
             <div className="flex items-center gap-4">
                <p className="font-medium">Quantity:</p>
                <div className="flex items-center border rounded-md">
                    <Button variant="ghost" size="icon" className="h-10 w-10">
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-10 text-center font-medium">1</span>
                    <Button variant="ghost" size="icon" className="h-10 w-10">
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>
            <Button size="lg" className="w-full transition-transform active:scale-95">
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <p className="text-sm text-center text-muted-foreground">{product.stockQuantity > 0 ? `In Stock: ${product.stockQuantity} items` : 'Out of Stock'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
