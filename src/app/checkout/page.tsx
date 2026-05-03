
"use client"

import { useState } from 'react';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CheckCircle2, CreditCard, Truck, MapPin, Wallet } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);

  const handleNext = () => setStep(prev => prev + 1);
  const handlePlaceOrder = () => {
    setOrderComplete(true);
    clearCart();
  };

  if (orderComplete) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-8 animate-in zoom-in-95 duration-500">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-4">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Order Received!</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Your delicious Japanese feast is being prepared by our master chefs. 
            Estimated delivery in <span className="font-bold text-foreground">35 minutes</span>.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link href="/profile">
            <Button className="bg-primary hover:bg-primary/90 w-full sm:w-auto px-8">Track Order</Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full sm:w-auto px-8">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-12">
        <div className="flex items-center justify-between relative">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2 relative z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                step >= s ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
              }`}>
                {s}
              </div>
              <span className={`text-xs font-medium ${step >= s ? 'text-primary' : 'text-muted-foreground'}`}>
                {s === 1 ? 'Delivery' : s === 2 ? 'Payment' : 'Review'}
              </span>
            </div>
          ))}
          <div className="absolute top-5 left-0 w-full h-0.5 bg-muted -z-0" />
          <div 
            className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-500 -z-0" 
            style={{ width: `${(step - 1) * 50}%` }} 
          />
        </div>
      </div>

      <div className="bg-card border rounded-2xl p-8 sm:p-12 shadow-sm space-y-8">
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Truck className="h-6 w-6 text-primary" /> Delivery Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Doe" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Delivery Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="address" placeholder="123 Sakura Way, Kyoto District" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="Zenith City" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+1 (555) 000-0000" />
              </div>
            </div>
            <Button onClick={handleNext} className="w-full h-12 bg-primary mt-4">Next: Payment Options</Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <CreditCard className="h-6 w-6 text-primary" /> Payment Method
            </h2>
            <RadioGroup defaultValue="cod" className="grid grid-cols-1 gap-4">
              <Label
                htmlFor="cod"
                className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors [&:has([data-state=checked])]:border-primary"
              >
                <div className="flex items-center gap-3">
                  <Wallet className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">Cash on Delivery</p>
                    <p className="text-xs text-muted-foreground">Pay when your order arrives</p>
                  </div>
                </div>
                <RadioGroupItem value="cod" id="cod" />
              </Label>
              <Label
                htmlFor="card"
                className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors [&:has([data-state=checked])]:border-primary opacity-60 grayscale"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">Credit Card (Coming Soon)</p>
                    <p className="text-xs text-muted-foreground">Secure online payment</p>
                  </div>
                </div>
                <RadioGroupItem value="card" id="card" disabled />
              </Label>
            </RadioGroup>
            <div className="flex gap-4 pt-4">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-grow">Back</Button>
              <Button onClick={handleNext} className="bg-primary flex-[2]">Next: Review & Confirm</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold">Review Your Order</h2>
            <div className="bg-secondary/20 p-6 rounded-lg space-y-4">
              <div className="flex justify-between font-medium">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Delivery & Service</span>
                <span>$1.50</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-4 border-t border-primary/20">
                <span>Total Amount</span>
                <span className="text-primary">${(totalPrice + 1.50).toFixed(2)}</span>
              </div>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground bg-blue-50 p-4 rounded-lg border border-blue-100 italic">
              * By clicking "Place Order", you agree to our terms of service and recognize that your order will be delivered to the specified address.
            </div>
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-grow">Back</Button>
              <Button onClick={handlePlaceOrder} className="bg-accent hover:bg-accent/90 flex-[2] h-12 text-lg">Place Order</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
