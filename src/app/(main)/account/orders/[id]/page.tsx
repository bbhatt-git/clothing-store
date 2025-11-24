'use client';
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { useUser, useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc, DocumentReference } from "firebase/firestore";
import type { Order } from "@/lib/definitions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

const statusSteps: { [key in 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled']: number } = {
    'Pending': 25,
    'Processing': 50,
    'Shipped': 75,
    'Delivered': 100,
    'Cancelled': 0,
};

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const { user } = useUser();
  const firestore = useFirestore();

  const orderRef = useMemoFirebase(() => {
    if (!user || !firestore || !params.id) return null;
    return doc(firestore, `users/${user.uid}/orders`, params.id) as DocumentReference<Order>;
  }, [user, firestore, params.id]);

  const { data: order, isLoading } = useDoc<Order>(orderRef);

  if (isLoading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading order details...</div>;
  }
  
  if (!order) {
    return notFound();
  }

  const progressValue = statusSteps[order.status] || 0;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Order Details</h1>
          <p className="text-muted-foreground">Order ID: {order.id}</p>
        </div>
        <Badge variant="secondary" className="text-lg mt-4 md:mt-0">{order.status}</Badge>
      </div>

      <Card className="mb-8">
        <CardHeader>
            <CardTitle>Order Status</CardTitle>
        </CardHeader>
        <CardContent>
            <Progress value={progressValue} className="w-full" />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>Pending</span>
                <span>Processing</span>
                <span>Shipped</span>
                <span>Delivered</span>
            </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Items Ordered</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead className="text-center">Quantity</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="flex items-center gap-4">
                           <Image src={item.product.imageUrls[0]} alt={item.product.name} width={64} height={80} className="rounded-md object-cover" data-ai-hint="product image" />
                           <span>{item.product.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">{item.quantity}</TableCell>
                      <TableCell className="text-right">${(item.product.price * item.quantity).toFixed(2)}</TableCell>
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
                <span>Shipping Address</span>
                <span className="text-right text-muted-foreground">{order.shippingAddress}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

    