import { notFound } from "next/navigation";
import Image from "next/image";
import { findProductById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Minus, Plus } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = findProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <Card className="overflow-hidden">
          <div className="aspect-[3/4] relative">
            <Image
              src={product.image.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={product.image.imageHint}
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
            <p className="text-sm text-center text-muted-foreground">In Stock: {product.stock} items</p>
          </div>
        </div>
      </div>
    </div>
  );
}
