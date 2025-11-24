'use client';
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc, updateDoc, DocumentReference, DocumentData } from "firebase/firestore";
import { ArrowLeft, CreditCard, MoreVertical, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Order, OrderStatus } from "@/lib/definitions";
import { useToast } from "@/hooks/use-toast";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";

const orderStatuses: OrderStatus[] = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrderDetailPage() {
  const { id: orderId } = useParams();
  const firestore = useFirestore();
  const { toast } = useToast();

  const orderRef = useMemoFirebase(() => {
    if (!firestore || !orderId) return null;
    const [userId, localOrderId] = (orderId as string).split('_');
    if (!userId || !localOrderId) return null;
    return doc(firestore, `users/${userId}/orders`, localOrderId) as DocumentReference<Order>;
  }, [firestore, orderId]);

  const { data: order, isLoading } = useDoc<Order>(orderRef);

  const handleStatusChange = (newStatus: OrderStatus) => {
    if (orderRef) {
      updateDocumentNonBlocking(orderRef, { status: newStatus });
      toast({ title: "Order status updated", description: `Order is now ${newStatus}.`});
    }
  };

  if (isLoading) {
    return <div>Loading order...</div>;
  }
  
  if (!order) {
    return notFound();
  }

  return (
    <div className="mx-auto grid max-w-5xl flex-1 auto-rows-max gap-4">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/admin/orders">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Order: {order.id}
        </h1>
        <Badge variant="outline" className="ml-auto sm:ml-0">
          {order.status}
        </Badge>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-6">
                {order.items.map((item, index) => (
                  <li key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Image src={item.product.image.imageUrl} alt={item.product.name} width={48} height={48} className="rounded-md object-cover" data-ai-hint={item.product.image.imageHint} />
                        <span className="text-sm font-medium">{item.product.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      x <span>{item.quantity}</span>
                    </span>
                    <span className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <Separator className="my-4" />
              <div className="flex justify-end font-bold text-lg">
                <span>Total: ${order.totalAmount.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Shipping Details</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
                <p>{order.customerName}</p>
                <p>{order.shippingAddress}</p>
            </CardContent>
          </Card>
        </div>
        <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Select defaultValue={order.status} onValueChange={handleStatusChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {orderStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Customer</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
                <p className="font-medium">{order.customerName}</p>
                <p className="text-muted-foreground">{order.customerEmail}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
