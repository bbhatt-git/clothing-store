import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/definitions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  // Gracefully handle cases where product or price might be missing.
  if (!product) {
    return null;
  }
  
  const primaryImageUrl = product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls[0] : null;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block">
          <div className="aspect-[3/4] relative bg-muted">
            {primaryImageUrl ? (
              <Image
                src={primaryImageUrl}
                alt={product.name || 'Product Image'}
                fill
                className="object-cover"
                data-ai-hint="product image"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                 <span className="text-xs text-muted-foreground">No Image</span>
              </div>
            )}
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-headline">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </CardTitle>
        {typeof product.price === 'number' && (
          <CardDescription className="mt-2 text-base font-bold text-primary">
            ${product.price.toFixed(2)}
          </CardDescription>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" variant="secondary">
          <Link href={`/products/${product.id}`}>
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

    