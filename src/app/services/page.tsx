import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactInfo from "@/components/ContactInfo";
import FloatingContacts from "@/components/FloatingContacts";
// import AirportTaxiRental from "@/components/AirportTaxiRental";
import Footer from "@/components/Footer";
import TaxiRental from "@/components/TaxiRental";

const Airport = () => {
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
                                        Services
                                    </BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>

                    {/* Hero Content */}
                    <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary">
                            Raj Cab Services
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Raj CAB provides best cars with neat and clean drivers for seamless rides.
                        </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-primary rounded-full opacity-20 blur-xl animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-primary rounded-full opacity-10 blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
            </section>

            {/* Airport Prepaid Taxi Section */}
            <section className="pb-20 pt-5 bg-gradient-subtle">
                <div className="container mx-auto px-4">

                    {/* Reuse TaxiRental component but modify for airport focus */}
                    <TaxiRental />
                </div>
            </section>

            {/* Footer */}
            <Footer />

            {/* Floating Contacts */}
            <FloatingContacts />
        </div>
    );
};

export default Airport;