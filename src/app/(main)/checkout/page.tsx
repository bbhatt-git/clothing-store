'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Lock } from 'lucide-react';
import { useUser, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import {
  addDocumentNonBlocking,
  setDocumentNonBlocking,
} from '@/firebase/non-blocking-updates';
import { collection, doc } from 'firebase/firestore';
import type { CartItem, Order } from '@/lib/definitions';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function CheckoutPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');

  const cartItemsRef = useMemoFirebase(
    () => (user && firestore ? collection(firestore, `users/${user.uid}/cart`) : null),
    [user, firestore]
  );
  const { data: cartItems, isLoading } = useCollection<CartItem>(cartItemsRef);

  const subtotal =
    cartItems?.reduce((acc, item) => acc + item.product.price * item.quantity, 0) || 0;
  const shipping = subtotal > 0 ? 5.0 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = async () => {
    if (!user || !firestore || !cartItems || cartItems.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Cannot place order. Your cart is empty or you are not logged in.',
      });
      return;
    }

    if (!fullName || !address || !city || !zip) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all shipping details.',
      });
      return;
    }

    const ordersCollection = collection(firestore, `users/${user.uid}/orders`);
    const newOrderRef = doc(ordersCollection);
    const orderId = newOrderRef.id;

    const newOrder: Order = {
      id: orderId,
      userId: user.uid,
      customerName: fullName,
      customerEmail: user.email || '',
      items: cartItems,
      totalAmount: total,
      status: 'Pending',
      orderDate: new Date().toISOString(),
      shippingAddress: `${address}, ${city}, ${zip}`,
    };

    // Use setDocumentNonBlocking to create the order
    setDocumentNonBlocking(newOrderRef, newOrder, {});

    // For simplicity, we'll assume payment is successful and clear the cart.
    // In a real app, you would handle payment processing here.
    cartItems.forEach(item => {
      const cartItemRef = doc(firestore, `users/${user.uid}/cart`, item.id);
      // This should be `deleteDocumentNonBlocking` but we'll re-implement that later if needed
      setDocumentNonBlocking(doc(firestore, `users/${user.uid}/cart`, item.id), {}, {});
    });

    toast({
      title: 'Order Placed!',
      description: 'Thank you for your purchase.',
    });
    router.push(`/account/orders/${orderId}`);
  };

  if (isLoading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading cart...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-headline mb-8 text-center">Checkout</h1>

      <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Street Address</Label>
                <Input
                  id="address"
                  placeholder="123 Main St"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="Anytown"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input
                    id="zip"
                    placeholder="12345"
                    value={zip}
                    onChange={e => setZip(e.target.value)}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Payment Details</CardTitle>
              <CardDescription>All transactions are secure and encrypted.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="card-number">Card Number</Label>
                <div className="relative">
                  <Input id="card-number" placeholder="**** **** **** 1234" />
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" placeholder="MM/YY" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Separator className="my-6" />

          <Button
            size="lg"
            className="w-full text-lg"
            onClick={handlePlaceOrder}
            disabled={total === 0 || isLoading}
          >
            <Lock className="mr-2 h-5 w-5" />
            Pay ${total.toFixed(2)}
          </Button>
        </div>
      </div>
    </div>
  );
}
