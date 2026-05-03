"use client"

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { MENU_ITEMS, MenuItem } from '@/lib/menu-data';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Plus, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function MenuPage() {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [addingId, setAddingId] = useState<string | null>(null);

  const categories = ['All', ...Array.from(new Set(MENU_ITEMS.map(i => i.category)))];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                           item.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const handleAddToCart = (item: MenuItem) => {
    setAddingId(item.id);
    addItem(item);
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your bag.`,
    });
    setTimeout(() => setAddingId(null), 1000);
  };

  return (
    <div className="container mx-auto py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold">The Menu</h1>
        <p className="text-muted-foreground">Authentic flavors crafted with precision and passion.</p>
      </div>

      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur py-4 border-b border-border/50">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search our delicious menu..." 
              className="pl-10 h-12"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar md:pb-0">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={activeCategory === cat ? 'default' : 'outline'}
                className="rounded-full whitespace-nowrap"
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredItems.map((item) => (
          <Card key={item.id} className="group overflow-hidden flex flex-col h-full border-none shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative h-56 overflow-hidden">
              <Image 
                src={item.image} 
                alt={item.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                data-ai-hint={item.imageHint}
              />
              <div className="absolute top-3 left-3">
                <Badge variant="secondary" className="bg-white/90 text-primary border-none font-bold">
                  {item.category}
                </Badge>
              </div>
            </div>
            <CardContent className="p-6 flex flex-col flex-grow space-y-4">
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors">{item.name}</h3>
                <span className="text-lg font-semibold text-primary">${item.price.toFixed(2)}</span>
              </div>
              <p className="text-sm text-muted-foreground flex-grow line-clamp-3 leading-relaxed">
                {item.description}
              </p>
              <Button 
                className={`w-full transition-all duration-300 ${addingId === item.id ? 'bg-green-600 hover:bg-green-600' : ''}`}
                onClick={() => handleAddToCart(item)}
                disabled={addingId === item.id}
              >
                {addingId === item.id ? (
                  <><Check className="mr-2 h-4 w-4" /> Added</>
                ) : (
                  <><Plus className="mr-2 h-4 w-4" /> Add to Order</>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">No dishes found matching your criteria. Try another search!</p>
          <Button variant="link" onClick={() => {setSearch(''); setActiveCategory('All')}}>
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}