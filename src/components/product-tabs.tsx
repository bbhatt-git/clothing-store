'use client';

import { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductGrid } from '@/app/product-grid';
import type { Product } from '@/lib/definitions';

interface ProductTabsProps {
  products: Product[];
}

export function ProductTabs({ products }: ProductTabsProps) {
  const categories = useMemo(() => {
    const allCategories = products.map(p => p.category);
    return ['All', ...Array.from(new Set(allCategories))];
  }, [products]);

  const [selectedTab, setSelectedTab] = useState('All');

  const filteredProducts = useMemo(() => {
    if (selectedTab === 'All') {
      return products;
    }
    return products.filter(p => p.category === selectedTab);
  }, [products, selectedTab]);

  return (
    <Tabs defaultValue="All" onValueChange={setSelectedTab} className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-5 mb-8">
        {categories.map(category => (
          <TabsTrigger key={category} value={category}>
            {category}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value={selectedTab}>
        <ProductGrid products={filteredProducts} />
      </TabsContent>
    </Tabs>
  );
}
