import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t pt-12 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <Link href="/" className="text-xl font-bold text-primary tracking-tighter">
              ZENITH BITES
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Experience the pinnacle of Japanese culinary artistry delivered straight to your door.
            </p>
            <div className="flex gap-4">
              <Instagram className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-accent transition-colors" />
              <Facebook className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-accent transition-colors" />
              <Twitter className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-accent transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 uppercase text-xs tracking-wider">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/menu" className="hover:text-primary transition-colors">Full Menu</Link></li>
              <li><Link href="/locations" className="hover:text-primary transition-colors">Locations</Link></li>
              <li><Link href="/catering" className="hover:text-primary transition-colors">Catering</Link></li>
              <li><Link href="/gift-cards" className="hover:text-primary transition-colors">Gift Cards</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 uppercase text-xs tracking-wider">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/help" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="/orders" className="hover:text-primary transition-colors">Order Status</Link></li>
              <li><Link href="/delivery" className="hover:text-primary transition-colors">Delivery Info</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 uppercase text-xs tracking-wider">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Subscribe for exclusive offers and updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-background border rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 Zenith Bites Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-foreground transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
