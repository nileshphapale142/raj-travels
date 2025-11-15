import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactInfo from "@/components/ContactInfo";
import FloatingContacts from "@/components/FloatingContacts";
import PilgrimageTours from "@/components/PilgrimageTours";
// import DreamDestinations from "@/components/DreamDestinations";
// import WorldDestinations from "@/components/WorldDestinations";
import CustomPackage from "@/components/CustomPackage";
import Footer from "@/components/Footer";
import mahakumbhImage from "@/assets/mahakumbh-2025.png";
import prayagrajAyodhyaImage from "@/assets/prayagraj-ayodhya-varanasi.png";
import prayagrajChitrakootImage from "@/assets/prayagraj-chitrakoot.png";
import Image from "next/image";

const TourPackages = () => {
    const mahakumbhPackages = [
        {
            title: "Kumbh Mela 2025 - Raj",
            subtitle: "3 Nights / 4 Days",
            image: mahakumbhImage
        },
        {
            title: "Prayagraj - Ayodhya - Raj",
            subtitle: "4 Nights / 5 Days",
            image: prayagrajAyodhyaImage
        },
        {
            title: "Prayagraj Chitrakoot Ayodhya Raj",
            subtitle: "3 Nights / 4 Days",
            image: prayagrajChitrakootImage
        }
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Contact Info */}
            <ContactInfo />

            {/* Navbar */}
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
                                        Tour Packages
                                    </BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>

                    {/* Hero Content */}
                    <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary">
                            Tour Packages
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Discover incredible destinations and spiritual journeys with our carefully curated tour packages.
                        </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-primary rounded-full opacity-20 blur-xl animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-primary rounded-full opacity-10 blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
            </section>

            {/* Mahakumbh 2025 Section */}
            <section className="py-20 bg-gradient-subtle">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16 animate-fade-in">
                        <h2 className="text-4xl font-bold text-foreground mb-4">
                            Mahakumbh 2025
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                            Maha Kumbh Mela 2025 - The Kumbh Mela is the largest congregation of humanity on Earth. The Maha Kumbh, held every 144 years, is an even grander celebration that takes place in Prayagraj, where the Ganga, Yamuna, and the mythical Saraswati rivers converge at the Triveni Sangam.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {mahakumbhPackages.map((pkg, index) => (
                            <div
                                key={pkg.title}
                                className="group relative overflow-hidden rounded-xl shadow-elegant hover-scale animate-fade-in cursor-pointer"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="aspect-[4/3] overflow-hidden">
                                    <Image
                                        src={pkg.image}
                                        alt={pkg.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        width={1920}
                                        height={800}
                                    />
                                    <div className="absolute inset-0 bg-gradient-overlay opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary-glow transition-colors duration-300">
                                        {pkg.title}
                                    </h3>
                                    <p className="text-white/90 text-sm">
                                        {pkg.subtitle}
                                    </p>
                                </div>

                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                        <svg className="w-6 h-6 text-primary-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pilgrimage Tours Section */}
            <PilgrimageTours />

            {/* Dream Destinations Section */}
            {/* <DreamDestinations /> */}

            {/* World Destinations Section */}
            {/* <WorldDestinations /> */}

            {/* Custom Package Section */}
            <CustomPackage />

            {/* Footer */}
            <Footer />

            {/* Floating Contacts */}
            <FloatingContacts />
        </div>
    );
};

export default TourPackages;