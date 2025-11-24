'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { Trash2, ArrowRight } from 'lucide-react';
import { useUser, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import type { CartItem } from '@/lib/definitions';
import {
  deleteDocumentNonBlocking,
  updateDocumentNonBlocking,
} from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';

export default function CartPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const cartItemsRef = useMemoFirebase(
    () => (user && firestore ? collection(firestore, `users/${user.uid}/cart`) : null),
    [user, firestore]
  );
  const { data: cartItems, isLoading } = useCollection<CartItem>(cartItemsRef);

  const subtotal =
    cartItems?.reduce((acc, item) => acc + item.product.price * item.quantity, 0) || 0;
  const shipping = subtotal > 0 ? 5.0 : 0;
  const total = subtotal + shipping;

  const handleRemoveItem = (itemId: string, productName: string) => {
    if (user && firestore) {
      const itemDocRef = doc(firestore, `users/${user.uid}/cart`, itemId);
      deleteDocumentNonBlocking(itemDocRef);
      toast({
        title: 'Item Removed',
        description: `${productName} has been removed from your cart.`,
        variant: 'destructive',
      });
    }
  };

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (user && firestore && newQuantity > 0) {
      const itemDocRef = doc(firestore, `users/${user.uid}/cart`, itemId);
      updateDocumentNonBlocking(itemDocRef, { quantity: newQuantity });
    }
  };

  if (isLoading || isUserLoading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading your cart...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-headline mb-8 text-center">Your Shopping Cart</h1>

      {!cartItems || cartItems.length === 0 ? (
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-4">Your cart is empty.</p>
          <Button asChild>
            <Link href="/">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50%]">Product</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cartItems.map(item => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="flex items-center gap-4">
                            <div className="relative w-16 h-20 rounded-md overflow-hidden">
                              <Image
                                src={item.product.imageUrls[0]}
                                alt={item.product.name}
                                fill
                                className="object-cover"
                                data-ai-hint="product image"
                              />
                            </div>
                            <div>
                              <p className="font-medium">{item.product.name}</p>
                              <p className="text-sm text-muted-foreground">
                                ${item.product.price.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={e =>
                              handleQuantityChange(item.id, parseInt(e.target.value, 10))
                            }
                            className="w-20"
                            min="1"
                          />
                        </TableCell>
                        <TableCell className="font-medium">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveItem(item.id, item.product.name)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" size="lg" disabled={total === 0}>
                  <Link href="/checkout">
                    Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

    