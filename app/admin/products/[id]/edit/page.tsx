'use client';
import Link from "next/link";
import Image from "next/image";
import { notFound, useParams, useRouter } from "next/navigation";
import { ArrowLeft, PlusCircle, Trash2 } from "lucide-react";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc, DocumentReference } from "firebase/firestore";
import React, { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const productCategories = ["Shirts", "Pants", "Jackets", "Shoes", "Accessories", "Apparel"];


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
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [category, setCategory] = useState('Apparel');


  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description);
      setStock(product.stockQuantity);
      setPrice(product.price);
      setImageUrls(product.imageUrls || []);
      setCategory(product.category || 'Apparel');
    }
  }, [product]);

  const handleAddImageUrl = () => {
    if (newImageUrl && !imageUrls.includes(newImageUrl)) {
      setImageUrls([...imageUrls, newImageUrl]);
      setNewImageUrl('');
    }
  };

  const handleRemoveImageUrl = (urlToRemove: string) => {
    setImageUrls(imageUrls.filter(url => url !== urlToRemove));
  };

  const handleSaveChanges = () => {
    if (productRef) {
      const updatedProduct = {
        name,
        description,
        price,
        stockQuantity: stock,
        imageUrls,
        category,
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
                    <CardTitle>Product Images</CardTitle>
                     <CardDescription>Add or remove URLs for product images.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4">
                        <div className="flex items-center gap-2">
                           <Input
                                id="new-image-url"
                                type="text"
                                placeholder="https://example.com/image.jpg"
                                value={newImageUrl}
                                onChange={(e) => setNewImageUrl(e.target.value)}
                            />
                            <Button size="icon" onClick={handleAddImageUrl}>
                                <PlusCircle className="h-4 w-4" />
                            </Button>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                        {imageUrls.map((url, index) => (
                            <div key={index} className="relative group">
                                <Image src={url} alt={`Product image ${index + 1}`} width={100} height={100} className="rounded-md object-cover w-full aspect-square" data-ai-hint="product image" />
                                <Button
                                    variant="destructive"
                                    size="icon"
                                    className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100"
                                    onClick={() => handleRemoveImageUrl(url)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Stock, Price & Category</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-6 sm:grid-cols-3">
                         <div className="grid gap-3">
                            <Label htmlFor="stock">Stock</Label>
                            <Input id="stock" type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))}/>
                        </div>
                         <div className="grid gap-3">
                            <Label htmlFor="price">Price</Label>
                            <Input id="price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))}/>
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="category">Category</Label>
                            <Select value={category} onValueChange={setCategory}>
                                <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                {productCategories.map((cat) => (
                                    <SelectItem key={cat} value={cat}>
                                    {cat}
                                    </SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>
          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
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
