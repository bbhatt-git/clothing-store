'use client';
import Link from "next/link";
import Image from "next/image";
import { notFound, useParams, useRouter } from "next/navigation";
import { ArrowLeft, Upload } from "lucide-react";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc, updateDoc, DocumentReference } from "firebase/firestore";
import React, { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Product } from "@/lib/definitions";

export default function EditProductPage() {
  const { id: productId } = useParams();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const productRef = useMemoFirebase(() => {
    if (!firestore || !productId) return null;
    return doc(firestore, 'products', productId as string) as DocumentReference<Product>;
  }, [firestore, productId]);
  
  const { data: product, isLoading } = useDoc<Product>(productRef);
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState(0);
  const [price, setPrice] = useState(0);

  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description);
      setStock(product.stockQuantity);
      setPrice(product.price);
    }
  }, [product]);

  const handleSaveChanges = () => {
    if (productRef) {
      const updatedProduct = {
        name,
        description,
        price,
        stockQuantity: stock,
      };
      updateDocumentNonBlocking(productRef, updatedProduct);
      toast({ title: "Product Updated", description: `${name} has been updated.` });
      router.push('/admin/products');
    }
  };

  if (isLoading) {
    return <div>Loading product...</div>;
  }

  if (!product) {
    return notFound();
  }

  return (
    <div className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
      <div className="mx-auto grid max-w-5xl flex-1 auto-rows-max gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" className="h-7 w-7" asChild>
            <Link href="/admin/products">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
            Edit Product
          </h1>
        </div>
        <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
          <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Product Details</CardTitle>
                <CardDescription>
                  Update the details for this product.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  <div className="grid gap-3">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      className="w-full"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Stock & Price</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-6 sm:grid-cols-2">
                         <div className="grid gap-3">
                            <Label htmlFor="stock">Stock</Label>
                            <Input id="stock" type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))}/>
                        </div>
                         <div className="grid gap-3">
                            <Label htmlFor="price">Price</Label>
                            <Input id="price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))}/>
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>
          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Product Image</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  <Image
                    alt={product.name}
                    className="aspect-square w-full rounded-md object-cover mb-4"
                    height="300"
                    src={product.imageUrl}
                    width="300"
                    data-ai-hint="product image"
                  />
                  <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="picture">Change Picture</Label>
                    <Input id="picture" type="file" />
                  </div>
                </div>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent>
                 <Button size="sm" variant="outline" className="w-full" onClick={() => router.push('/admin/products')}>
                    Discard Changes
                  </Button>
                  <Button size="sm" className="w-full mt-2" onClick={handleSaveChanges}>Save Product</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
