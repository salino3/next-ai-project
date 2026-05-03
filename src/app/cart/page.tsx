"use client"

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, Minus, ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import MealPairing from '@/components/MealPairing';

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-secondary/30 text-muted-foreground mb-4">
          <ShoppingBag className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-bold">Your Bag is Empty</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Explore our menu and discover something delicious to add to your order.
        </p>
        <Link href="/menu">
          <Button className="bg-primary hover:bg-primary/90 mt-4">
            Browse Menu
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart List */}
        <div className="flex-grow space-y-8">
          <div className="flex items-center justify-between border-b pb-6">
            <h1 className="text-3xl font-bold">Your Order</h1>
            <span className="text-muted-foreground">{totalItems} items</span>
          </div>

          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 sm:gap-6 animate-in fade-in slide-in-from-left-4 duration-300">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-grow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">{item.category}</p>
                    <p className="text-sm font-semibold text-primary">${item.price.toFixed(2)}</p>
                  </div>
                  
                  <div className="flex items-center justify-between sm:gap-8">
                    <div className="flex items-center border rounded-md h-9">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-full px-2"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-full px-2"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-bold w-16 text-right">${(item.price * item.quantity).toFixed(2)}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8">
            <Link href="/menu" className="text-primary hover:underline flex items-center gap-2 text-sm font-medium">
              <ArrowLeft className="h-4 w-4" /> Continue Ordering
            </Link>
          </div>

          {/* AI Tool */}
          <MealPairing />
        </div>

        {/* Summary */}
        <div className="lg:w-[400px]">
          <div className="bg-card border rounded-xl p-8 sticky top-28 space-y-6 shadow-sm">
            <h2 className="text-xl font-bold">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Service Fee</span>
                <span>$1.50</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">${(totalPrice + 1.50).toFixed(2)}</span>
              </div>
            </div>
            <Link href="/checkout" className="block">
              <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-md font-bold">
                Checkout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
                Estimated Delivery: 25-40 mins
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
