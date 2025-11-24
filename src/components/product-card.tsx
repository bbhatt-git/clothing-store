import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/definitions";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  if (!product) {
    return null;
  }
  
  const primaryImageUrl = product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls[0] : null;

  return (
    <Card className="group relative overflow-hidden rounded-lg transition-all duration-300 hover:shadow-xl">
        <Link href={`/products/${product.id}`} className="block">
            <div className="aspect-[3/4] relative bg-muted overflow-hidden">
            {primaryImageUrl ? (
                <Image
                src={primaryImageUrl}
                alt={product.name || 'Product Image'}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint="product image"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
            ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                <span className="text-xs text-muted-foreground">No Image</span>
                </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
                <Button tabIndex={-1} className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" variant="secondary">
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
            </div>
        </Link>
      <CardContent className="p-4 bg-card">
        <h3 className="text-lg font-headline font-semibold text-card-foreground truncate">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        {typeof product.price === 'number' && (
          <p className="mt-1 text-base font-bold text-primary">
            ${product.price.toFixed(2)}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
