'use client';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import {
  useDoc,
  useFirestore,
  useMemoFirebase,
  useUser,
} from '@/firebase';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates'
import { doc, DocumentReference, collection, getDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Minus, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Product } from '@/lib/definitions';
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { cn } from '@/lib/utils';
import type { Metadata } from 'next';
import { initializeFirebase } from '@/firebase/server';

type Props = {
  params: { id: string };
};

async function getProduct(id: string): Promise<Product | null> {
  const { firestore } = initializeFirebase();
  if (!firestore) return null;
  const productRef = doc(firestore, 'products', id);
  const productSnap = await getDoc(productRef);
  if (productSnap.exists()) {
    return { id: productSnap.id, ...productSnap.data() } as Product;
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.id);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }
  
  const imageUrl = product.imageUrls?.[0];

  return {
    title: `${product.name} - Clothing Store`,
    description: product.description,
    openGraph: {
      title: `${product.name} - Clothing Store`,
      description: product.description,
      images: imageUrl ? [
        {
          url: imageUrl,
          width: 800,
          height: 600,
          alt: product.name,
        },
      ] : [],
    },
  };
}


export default function ProductDetailPage() {
  const { id: productId } = useParams();
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [api, setApi] = useState<any>()
  const [current, setCurrent] = useState(0)

  const productRef = useMemoFirebase(() => {
    if (!firestore || !productId) return null;
    return doc(firestore, 'products', productId as string) as DocumentReference<Product>;
  }, [firestore, productId]);

  const { data: product, isLoading } = useDoc<Product>(productRef);
  
   React.useEffect(() => {
    if (!api) {
      return
    }
 
    setCurrent(api.selectedScrollSnap() + 1)
 
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
    
  }, [api])


  const handleAddToCart = () => {
    if (!user || !firestore || !product) {
      toast({
        variant: 'destructive',
        title: 'Please log in',
        description: 'You need to be logged in to add items to your cart.',
      });
      return;
    }

    const cartCollectionRef = collection(firestore, `users/${user.uid}/cart`);
    const cartItemRef = doc(cartCollectionRef, product.id); // Use product ID as doc ID

    const cartItem = {
      id: product.id, // Store product id as cart item id
      product: product,
      quantity: quantity,
    };

    setDocumentNonBlocking(cartItemRef, cartItem, { merge: true });

    toast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  if (isLoading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  if (!product) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <section>
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
              {product.imageUrls?.map((url, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="aspect-[3/4] relative">
                        <Image
                          src={url}
                          alt={`${product.name} - image ${index + 1}`}
                          fill
                          className="object-cover"
                          data-ai-hint="product image"
                           sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            {product.imageUrls && product.imageUrls.length > 1 && (
              <>
                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
              </>
            )}
          </Carousel>
           <div className="py-2 text-center text-sm text-muted-foreground">
              {product.imageUrls && product.imageUrls.length > 1 && (
                 <div className="flex justify-center items-center gap-2 mt-4">
                    {product.imageUrls.map((_, i) => (
                      <button 
                        key={i} 
                        onClick={() => api.scrollTo(i)} 
                        className={cn(
                          "h-2 w-2 rounded-full transition-all", 
                          current - 1 === i ? "w-4 bg-primary" : "bg-muted"
                        )}
                      ></button>
                    ))}
                  </div>
              )}
            </div>
        </section>

        <section className="flex flex-col h-full">
          <div className="flex-grow">
            <h1 className="text-3xl lg:text-4xl font-bold font-headline mb-2">{product.name}</h1>
            <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
            <p className="text-muted-foreground text-lg leading-relaxed">{product.description}</p>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <p className="font-medium">Quantity:</p>
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10"
                  onClick={decrementQuantity}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-10 text-center font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10"
                  onClick={incrementQuantity}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button
              size="lg"
              className="w-full transition-transform active:scale-95"
              onClick={handleAddToCart}
              disabled={product.stockQuantity === 0}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.stockQuantity > 0 ? 'Add to Cart' : 'Out of Stock'}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              {product.stockQuantity > 0
                ? `In Stock: ${product.stockQuantity} items`
                : 'Out of Stock'}
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
