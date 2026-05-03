
"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings, Package, MapPin, Heart, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const pastOrders = [
    { id: 'ZB-8921', date: 'Oct 24, 2024', total: 45.50, status: 'Delivered', items: 'Sushi Platter Deluxe, Gyoza' },
    { id: 'ZB-7734', date: 'Oct 12, 2024', total: 22.00, status: 'Delivered', items: 'Tonkotsu Ramen' },
    { id: 'ZB-6612', date: 'Sep 29, 2024', total: 68.00, status: 'Delivered', items: 'Shrimp Tempura, Spicy Tuna Roll (x2)' },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar / User Info */}
        <div className="md:w-1/3 space-y-6">
          <Card>
            <CardContent className="p-8 text-center space-y-4">
              <Avatar className="w-24 h-24 mx-auto border-4 border-primary/10">
                <AvatarImage src="https://picsum.photos/seed/user/200" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">John Doe</h2>
                <p className="text-sm text-muted-foreground">Premium Member since 2024</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none">1,250 Points</Badge>
                <Badge variant="secondary" className="bg-accent/10 text-accent border-none">Elite Foodie</Badge>
              </div>
            </CardContent>
            <div className="border-t">
              <Button variant="ghost" className="w-full justify-start rounded-none h-14 px-8 text-muted-foreground hover:text-foreground">
                <Settings className="mr-3 h-5 w-5" /> Account Settings
              </Button>
              <Button variant="ghost" className="w-full justify-start rounded-none h-14 px-8 text-muted-foreground hover:text-foreground">
                <LogOut className="mr-3 h-5 w-5" /> Log Out
              </Button>
            </div>
          </Card>
        </div>

        {/* Content Tabs */}
        <div className="md:w-2/3">
          <Tabs defaultValue="orders" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 h-12">
              <TabsTrigger value="orders" className="flex items-center gap-2">
                <Package className="h-4 w-4" /> Orders
              </TabsTrigger>
              <TabsTrigger value="addresses" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Addresses
              </TabsTrigger>
              <TabsTrigger value="favorites" className="flex items-center gap-2">
                <Heart className="h-4 w-4" /> Favorites
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="space-y-4">
              <h3 className="text-xl font-bold mb-4">Order History</h3>
              {pastOrders.map((order) => (
                <Card key={order.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-base">Order #{order.id}</CardTitle>
                        <CardDescription>{order.date}</CardDescription>
                      </div>
                      <Badge className="bg-green-500 hover:bg-green-500">{order.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="px-6 pb-6 space-y-4">
                    <p className="text-sm text-muted-foreground">{order.items}</p>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="font-bold">${order.total.toFixed(2)}</span>
                      <Button variant="outline" size="sm">Reorder</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="addresses" className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Manage Addresses</h3>
                <Button size="sm" className="bg-primary">+ Add New</Button>
              </div>
              <Card>
                <CardContent className="p-6 flex justify-between items-start">
                  <div className="flex gap-4">
                    <div className="p-2 bg-primary/10 rounded text-primary">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">Home</h4>
                      <p className="text-sm text-muted-foreground">123 Sakura Way, Kyoto District</p>
                      <p className="text-sm text-muted-foreground">Zenith City, 10001</p>
                    </div>
                  </div>
                  <Badge variant="outline">Default</Badge>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex justify-between items-start">
                  <div className="flex gap-4">
                    <div className="p-2 bg-accent/10 rounded text-accent">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">Work</h4>
                      <p className="text-sm text-muted-foreground">456 Tech Tower, Downtown</p>
                      <p className="text-sm text-muted-foreground">Zenith City, 10005</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary underline">Make Default</Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="favorites" className="space-y-4 text-center py-20 bg-muted/20 rounded-xl">
              <Heart className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-bold">No Favorites Yet</h3>
              <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                Save your favorite dishes for quicker ordering next time.
              </p>
              <Link href="/menu">
                <Button variant="link" className="text-primary mt-2">Go to Menu</Button>
              </Link>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';
