"use client"

import { useEffect } from "react";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import ContactInfo from "@/components/ContactInfo";
import Footer from "@/components/Footer";
import FloatingContacts from "@/components/FloatingContacts";
import { getPackageById } from "@/data/packages";
import { PackageData } from "@/data/packages";
import Image from "next/image";
import { redirect } from "next/navigation";
import { use } from "react";
import CallNowButton from "@/components/CallNowButton";


type Params = {
    name: string;
};

type PageProps = {
    params: Promise<Params>;
};


const PackageDetail:React.FC<PageProps> = ({params}) => {
    const { name  } = use(params);

    const packageData: PackageData | undefined = name ? getPackageById(name) : undefined;

    useEffect(() => {
        if (!packageData) {
            redirect('/tour-packages');
        }
    }, [packageData]);

    if (!packageData) {
        return null;
    }

    return (
        <div className="min-h-screen bg-background">
            {/* <ContactInfo /> */}
            <Navbar />

            {/* Hero Section with Breadcrumb */}
            <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10 overflow-hidden">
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
                                    <BreadcrumbLink
                                        href="/package"
                                        className="text-muted-foreground hover:text-primary transition-colors duration-300 font-medium text-sm"
                                    >
                                        Tour Packages
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator>
                                    <ChevronRight className="w-4 h-4 text-primary" />
                                </BreadcrumbSeparator>
                                <BreadcrumbItem>
                                    <BreadcrumbPage className="text-primary font-semibold text-sm">
                                        {packageData.title}
                                    </BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>

                    {/* Hero Content */}
                    <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary">
                            {packageData.title}
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            {packageData.subtitle}
                        </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-primary rounded-full opacity-20 blur-xl animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-primary rounded-full opacity-10 blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Left Sidebar - Package Info */}
                        <div className="lg:col-span-1">
                            <div className="glass-card p-8 rounded-xl border border-border/20 shadow-elegant sticky top-24 space-y-6">
                                <div>
                                    <h3 className="text-red-600 font-bold text-lg mb-2">DURATION</h3>
                                    <p className="text-foreground font-semibold text-xl">{packageData.duration}</p>
                                </div>

                                <div className="border-t border-border pt-6">
                                    <h3 className="text-red-600 font-bold text-lg mb-2">Start City:
                                        <span className="text-foreground ml-2">{packageData.startCity}</span>
                                    </h3>
                                </div>

                                <div className="border-t border-border pt-6">
                                    <h3 className="text-red-600 font-bold text-lg mb-2">End City:
                                        <span className="text-foreground ml-2">{packageData.endCity}</span>
                                    </h3>
                                </div>

                                <div className="border-t border-border pt-6">
                                    <h3 className="text-red-600 font-bold text-lg mb-2">Type of Trip:
                                        <span className="text-foreground ml-2">{packageData.tripType}</span>
                                    </h3>
                                </div>
                            </div>
                        </div>

                        {/* Right Content - Image, Description & Itinerary */}
                        <div className="lg:col-span-2 space-y-12">
                            {/* Hero Image */}
                            <div className="rounded-xl overflow-hidden shadow-elegant animate-fade-in">
                                <Image
                                    src={packageData.image}
                                    alt={packageData.title}
                                    className="w-full h-[400px] object-cover"
                                />
                            </div>

                            {/* Package Title */}
                            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                                <h2 className="text-4xl font-bold text-foreground mb-6">
                                    {packageData.title.toUpperCase()}
                                </h2>
                                <p className="text-muted-foreground leading-relaxed text-lg">
                                    {packageData.description}
                                </p>
                            </div>

                            {/* Itinerary Section */}
                            <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
                                <h2 className="text-4xl font-bold text-blue-600 mb-8">ITINERARY</h2>

                                <div className="space-y-8">
                                    {packageData.itinerary.map((day, index) => (
                                        <div key={index} className="space-y-4">
                                            <h3 className="text-2xl font-bold text-foreground">{day.day}</h3>
                                            <div className="space-y-3">
                                                {day.activities.map((activity, actIndex) => (
                                                    <div key={actIndex} className="flex gap-4">
                                                        <div className="flex-shrink-0 mt-1.5">
                                                            <div className="w-6 h-6 rounded-full border-4 border-yellow-500 bg-background"></div>
                                                        </div>
                                                        <p className="text-foreground leading-relaxed flex-1">{activity}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Book Now Button */}
                            <div className="flex justify-center pt-8 animate-fade-in" style={{ animationDelay: "0.6s" }}>
                                <CallNowButton showIcon={true} className="px-10 py-6 text-bold" title="BOOK NOW"/>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <FloatingContacts />
        </div>
    );
};

export default PackageDetail;
