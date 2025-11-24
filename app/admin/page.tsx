'use client';
import Link from "next/link";
import { ArrowUpRight, DollarSign, CreditCard, Users, PlusCircle, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, collectionGroup, query, limit, orderBy } from "firebase/firestore";
import type { Order, Product } from "@/lib/definitions";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

export default function Dashboard() {
  const firestore = useFirestore();

  const recentOrdersQuery = useMemoFirebase(
    () => (firestore ? query(collectionGroup(firestore, "orders"), orderBy("orderDate", "desc"), limit(5)) : null),
    [firestore]
  );
  
  const allOrdersQuery = useMemoFirebase(
    () => (firestore ? query(collectionGroup(firestore, "orders")) : null),
    [firestore]
  );

  const productsCollection = useMemoFirebase(
    () => (firestore ? collection(firestore, 'products') : null),
    [firestore]
  );

  const { data: recentOrders, isLoading: isLoadingRecent } = useCollection<Order>(recentOrdersQuery);
  const { data: allOrders, isLoading: isLoadingAll } = useCollection<Order>(allOrdersQuery);
  const { data: products, isLoading: isLoadingProducts } = useCollection<Product>(productsCollection);

  const totalRevenue = allOrders?.reduce((acc, order) => acc + order.totalAmount, 0) || 0;
  const totalSales = allOrders?.length || 0;
  const totalProducts = products?.length || 0;

  const monthlyRevenue = useMemoFirebase(() => {
    const revenueByMonth: { [key: string]: number } = {};
     if (!allOrders) return [];
    
    allOrders.forEach(order => {
        const date = new Date(order.orderDate);
        const month = date.toLocaleString('default', { month: 'short' });
        if (revenueByMonth[month]) {
            revenueByMonth[month] += order.totalAmount;
        } else {
            revenueByMonth[month] = order.totalAmount;
        }
    });

    const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    return monthOrder.map(month => ({
        month,
        revenue: revenueByMonth[month] || 0
    })).filter(d => d.revenue > 0);

  }, [allOrders]);
  

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--primary))",
    },
  };

  const isLoading = isLoadingRecent || isLoadingAll || isLoadingProducts;

  if (isLoading) {
    return <div>Loading dashboard data...</div>
  }
  
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
          <Button asChild size="sm" className="gap-1">
            <Link href="/admin/products/new">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Add Product</span>
            </Link>
          </Button>
        </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Sales
            </CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{totalSales}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Products
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        <div className="lg:col-span-4">
             <Card>
                <CardHeader>
                    <CardTitle>Revenue Overview</CardTitle>
                    <CardDescription>Monthly revenue from sales.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                        <BarChart accessibilityLayer data={monthlyRevenue}>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                            />
                            <YAxis tickLine={false} axisLine={false} stroke="#888888" fontSize={12} tickFormatter={(value) => `$${value}`} />
                            <Tooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
         <div className="lg:col-span-3">
             <Card>
                <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>
                    An overview of your most recent orders.
                    </CardDescription>
                </div>
                <Button asChild size="sm" className="ml-auto gap-1">
                    <Link href="/admin/orders">
                    View All
                    <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </Button>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {recentOrders && recentOrders.map((order) => (
                        <TableRow key={order.id}>
                        <TableCell>
                            <div className="font-medium">{order.customerName}</div>
                            <div className="hidden text-sm text-muted-foreground md:inline">
                            {order.customerEmail}
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant="outline">{order.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">${order.totalAmount.toFixed(2)}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
