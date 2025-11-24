'use client';

import { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductGrid } from '@/app/product-grid';
import type { Product } from '@/lib/definitions';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface ProductTabsProps {
  products: Product[];
}

export function ProductTabs({ products }: ProductTabsProps) {
  const categories = useMemo(() => {
    const allCategories = products.map(p => p.category).filter(Boolean);
    return ['All', ...Array.from(new Set(allCategories as string[]))];
  }, [products]);

  const [selectedTab, setSelectedTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    let categoryFiltered = products;
    if (selectedTab !== 'All') {
      categoryFiltered = products.filter(p => p.category === selectedTab);
    }
    
    if (!searchTerm) {
        return categoryFiltered;
    }

    return categoryFiltered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  }, [products, selectedTab, searchTerm]);

  return (
    <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
            <div className="relative w-full md:w-auto md:flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search for products..."
                    className="pl-10 w-full"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <TabsList className="grid w-full overflow-x-auto md:w-auto grid-cols-2 sm:grid-cols-3 md:grid-cols-none md:flex">
                {categories.map(category => (
                <TabsTrigger key={category} value={category}>
                    {category}
                </TabsTrigger>
                ))}
            </TabsList>
       </div>
       {categories.map(category => (
          <TabsContent key={category} value={category}>
            <ProductGrid products={filteredProducts} />
          </TabsContent>
       ))}
    </Tabs>
  );
}
