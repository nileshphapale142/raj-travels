"use client"

import { Phone, Facebook, Twitter, Instagram } from "lucide-react";
import { useEffect, useState } from "react";

const ContactInfo = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY !== 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`bg-secondary text-secondary-foreground py-2 px-4 transition-all duration-300 ${
      isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-full'
    }`}>
      <div className="container mx-auto flex justify-between items-center text-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>Call Us: +91 9453 788 158</span>
          </div>
          <span className="hidden md:block">|</span>
          <span className="hidden md:block">24/7 Service Available</span>
        </div>
        
        <div className="flex items-center gap-3">
          <a href="#" className="hover:text-primary transition-colors duration-200">
            <Facebook className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-primary transition-colors duration-200">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-primary transition-colors duration-200">
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;