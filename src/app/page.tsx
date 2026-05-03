import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MENU_ITEMS } from '@/lib/menu-data';
import { ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react';

export default function Home() {
  const featuredItems = MENU_ITEMS.slice(0, 3);
  const categories = [
    { name: 'Sushi', icon: '🍣', hint: 'sushi roll' },
    { name: 'Ramen', icon: '🍜', hint: 'ramen soup' },
    { name: 'Tempura', icon: '🍤', hint: 'fried tempura' },
    { name: 'Appetizers', icon: '🥟', hint: 'dumplings' },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <Image 
          src="https://picsum.photos/seed/feast/1200/600"
          alt="Japanese Feast"
          fill
          className="object-cover brightness-[0.4]"
          priority
          data-ai-hint="japanese feast"
        />
        <div className="container relative z-10 text-white space-y-6">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Savor the Zenith of <span className="text-accent">Flavor</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200">
              Traditional Japanese artistry meets modern convenience. Explore our curated menu of authentic delicacies delivered fresh to your door.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/menu">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">
                  Order Now
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-primary border-white hover:bg-white/10 hover:text-white px-8">
                View Specials
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Explore by Category</h2>
          <Link href="/menu" className="text-primary hover:underline flex items-center gap-1 font-medium">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link key={cat.name} href={`/menu?category=${cat.name}`}>
              <Card className="hover:border-primary transition-all group overflow-hidden cursor-pointer bg-card/50">
                <CardContent className="p-8 flex flex-col items-center gap-4">
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {cat.icon}
                  </span>
                  <h3 className="font-semibold text-lg">{cat.name}</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Items */}
      <section className="bg-secondary/20 py-16">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Chef's Signature Dishes</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Hand-picked selections that showcase our commitment to fresh ingredients and traditional techniques.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden group border-none shadow-xl hover:shadow-2xl transition-all">
                <div className="relative h-64">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={item.imageHint}
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {item.description}
                  </p>
                  <Link href="/menu" className="block pt-2">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                      Add to Cart
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent">
              <Star className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold">Premium Quality</h3>
            <p className="text-muted-foreground text-sm">
              We source the freshest seafood and seasonal vegetables daily from trusted local markets.
            </p>
          </div>
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <Clock className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold">Rapid Delivery</h3>
            <p className="text-muted-foreground text-sm">
              Our streamlined process ensures your meal arrives at the peak of freshness and temperature.
            </p>
          </div>
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-600">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold">Secure Orders</h3>
            <p className="text-muted-foreground text-sm">
              Multiple payment options and real-time tracking provide peace of mind for every transaction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
