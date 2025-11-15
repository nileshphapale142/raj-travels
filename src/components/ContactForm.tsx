"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Home, Phone, Mail } from "lucide-react";
import Image from "next/image";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0">
        <Image 
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=800&fit=crop" 
          alt="Contact background"
          className="w-full h-full object-cover"
            width={1920}
            height={800}
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-90"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="text-white animate-fade-in">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                  <Home className="w-6 h-6 text-primary-glow" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary-glow">Raj, Uttar Pradesh</h3>
                  <p className="text-white/90 text-sm">
                    1-C-5, Ram Niwas, Beside Munshi
                  </p>
                  <p className="text-white/90 text-sm">
                    Premchand Park, Brij En Clave
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary-glow" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary-glow">+91 9453 788 158</h3>
                  <p className="text-white/90 text-sm">Sun to Sat 9am to 8 pm</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary-glow" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary-glow">Rajcab@gmail.com</h3>
                  <p className="text-white/90 text-sm">Send us your query anytime!</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="glass-card border-0 shadow-elegant animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="bg-white/95 border-border/50"
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-white/95 border-border/50"
                    required
                  />
                </div>
                
                <Input
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="bg-white/95 border-border/50"
                  required
                />
                
                <textarea
                  name="message"
                  placeholder="Enter Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-3 py-2 border border-border/50 rounded-md bg-white/95 resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
                
                <Button 
                  type="submit"
                  className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                  size="lg"
                >
                  SEND MESSAGE
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;