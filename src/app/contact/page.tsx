"use client"

import { useState, useMemo } from "react";
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactInfo from "@/components/ContactInfo";
import Footer from "@/components/Footer";
import FloatingContacts from "@/components/FloatingContacts";
import 'leaflet/dist/leaflet.css';
// import L from 'leaflet';
import dynamic from "next/dynamic";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import Image from "next/image";

// Fix for default markers in react-leaflet
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//     iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
//     iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
//     shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
// });

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const Map = useMemo(() => dynamic(
        () => import('@/components/Map'),
        {
            loading: () => <p>A map is loading...</p>,
            ssr: false
        }
    ), []);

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

    // Raj coordinates
    // const position: [number, number] = [25.2677, 82.9739];

    return (
        <div className="relative">
            {/* Contact Info Bar */}
            <ContactInfo />

            {/* Navigation */}
            <Navbar />

            {/* Hero Section */}
            <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.1)_0%,transparent_50%)]" />

                <div className="container mx-auto px-4 text-center z-10">
                    {/* Modern Breadcrumb */}
                    <div className="flex justify-center mb-8 animate-fade-in">
                        <Breadcrumb className="glass-card px-6 py-3 rounded-full border border-border/20 shadow-elegant">
                            <BreadcrumbList className="flex items-center gap-2">
                                <BreadcrumbItem>
                                    <BreadcrumbLink
                                        href="/"
                                        className="text-muted-foreground hover:text-primary transition-colors duration-300 font-medium text-sm"
                                    >
                                        Home
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator>
                                    <ChevronRight className="w-4 h-4 text-primary" />
                                </BreadcrumbSeparator>
                                <BreadcrumbItem>
                                    <BreadcrumbPage className="text-primary font-semibold text-sm">
                                        Contact
                                    </BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>

                    {/* Hero Content */}
                    <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary">
                            Contact Us
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Raj CAB provides best cars with neat and clean drivers for seamless airport transfers.
                        </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-primary rounded-full opacity-20 blur-xl animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-primary rounded-full opacity-10 blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="py-20 bg-background relative overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=800&fit=crop"
                        alt="Contact background"
                        className="w-full h-full object-cover opacity-5"
                        width={1920}
                        height={800}
                    />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 min-h-[600px]">
                        {/* Left Side - Contact Information & Form */}
                        <div className="space-y-8 animate-fade-in">
                            {/* Contact Information */}
                            <div className="space-y-6">
                                <h2 className="text-3xl font-bold text-foreground mb-8">Get In Touch</h2>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-2 text-primary">Office Address</h3>
                                        <p className="text-muted-foreground text-sm">
                                            1-C-5, Ram Niwas, Beside Munshi
                                        </p>
                                        <p className="text-muted-foreground text-sm">
                                            Premchand Park, Brij En Clave
                                        </p>
                                        <p className="text-muted-foreground text-sm">
                                            Raj, Uttar Pradesh, India
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-2 text-primary">Phone Number</h3>
                                        <p className="text-muted-foreground text-sm">+91 9453 788 158</p>
                                        <p className="text-muted-foreground text-sm">Available: Sun to Sat 9am to 8pm</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-2 text-primary">Email Address</h3>
                                        <p className="text-muted-foreground text-sm">Rajcab@gmail.com</p>
                                        <p className="text-muted-foreground text-sm">Send us your query anytime!</p>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <Card className="glass-card border-0 shadow-elegant">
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

                        {/* Right Side - Map */}
                        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                            <Map/>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer />

            {/* Floating Contact Buttons */}
            <FloatingContacts />
        </div>
    );
};

export default Contact;