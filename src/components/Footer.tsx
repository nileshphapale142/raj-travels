import { Facebook, Twitter } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold mb-4">
              <span className="text-primary">Raj</span> CAB
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Your trusted travel partner for exploring the spiritual city of Raj and beyond. 
              Professional service with experienced drivers.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/airport" className="text-muted-foreground hover:text-primary transition-colors">Airport Transfer</Link></li>
              <li><Link href="/package" className="text-muted-foreground hover:text-primary transition-colors">Tour Packages</Link></li>
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Rent a Car</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Follow Us</h3>
            <div className="flex gap-4">
              <Link href="/" className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="/" className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span>Terms & Conditions: <Link href="/" className="text-primary hover:underline">Terms & Conditions</Link></span>
            <span>Refund Policy: <Link href="/" className="text-primary hover:underline">Refund Policy</Link></span>
            <span>Privacy Policy: <Link href="/" className="text-primary hover:underline">Privacy Policy</Link></span>
            <span>GST Number: 09AIJPS1864R1Z8</span>
          </div>
          
          <div className="text-sm text-muted-foreground">
            Copyright © 2024. All rights reserved | Managed by <span className="text-primary">Raj CAB</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;