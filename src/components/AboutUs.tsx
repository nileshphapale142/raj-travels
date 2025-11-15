// filepath: c:\Users\NileshPhapale\Desktop\Fun\Raj-cab\src\components\AboutUs.tsx
// import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Car, Phone, HeartHandshake } from "lucide-react";

const AboutUs = () => {
    const features = [
        {
            icon: <Building2 className="w-10 h-10 text-primary" />,
            title: "Expert Local Guides",
            description: "Our experienced guides provide deep insights into Raj's rich spiritual and cultural heritage."
        },
        {
            icon: <Car className="w-10 h-10 text-red-500" />,
            title: "Comfortable Transportation",
            description: "Well-maintained fleet of vehicles ensuring safe and comfortable journeys to all destinations."
        },
        {
            icon: <Phone className="w-10 h-10 text-pink-500" />,
            title: "24/7 Support",
            description: "Round-the-clock customer support to assist you throughout your pilgrimage and travel experience."
        },
        {
            icon: <HeartHandshake className="w-10 h-10 text-yellow-500" />,
            title: "Customized Packages",
            description: "Tailored tour packages designed to meet your specific spiritual and travel requirements."
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-amber-500">
                        About Sacred Journeys
                    </h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-8 rounded-full" />
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        With over a decade of experience in spiritual tourism, we are your trusted companion for exploring
                        the sacred city of Raj and beyond. Our passion lies in creating meaningful spiritual journeys
                        that connect you with India&apos;s rich cultural heritage and divine traditions.
                    </p>
                </div>

                {/* Our Mission Section */}
                <div className="text-center mb-16">
                    <h3 className="text-3xl font-bold text-primary mb-4">Our Mission</h3>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        To provide authentic, respectful, and transformative spiritual travel experiences that honor India&apos;s sacred traditions while creating lasting memories for every pilgrim.
                    </p>
                </div>


                {/* Main Content */}
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="card-bg p-8 rounded-2xl shadow-md">
                            <h3 className="text-2xl font-bold mb-4 text-foreground">
                                Your Gateway to Spiritual India
                            </h3>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                Founded in 2010, Sacred Journeys has been at the forefront of spiritual tourism in India.
                                We specialize in creating authentic experiences that honor the sacred traditions while
                                ensuring modern comfort and convenience for our travelers.
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                From the ghats of Raj to the temples of South India, from the Himalayan shrines
                                to the coastal pilgrimage sites, we have crafted countless journeys that have touched
                                the hearts and souls of thousands of pilgrims from around the world.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <div className="bg-gray-100 px-6 py-3 rounded-full">
                                <span className="text-amber-500 font-bold text-lg">10+</span>
                                <span className="text-muted-foreground ml-2">Years Experience</span>
                            </div>
                            <div className="bg-gray-100 px-6 py-3 rounded-full">
                                <span className="text-amber-500 font-bold text-lg">5000+</span>
                                <span className="text-muted-foreground ml-2">Happy Pilgrims</span>
                            </div>
                            <div className="bg-gray-100 px-6 py-3 rounded-full">
                                <span className="text-amber-500 font-bold text-lg">50+</span>
                                <span className="text-muted-foreground ml-2">Sacred Destinations</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {features.map((feature, index) => (
                            <Card key={index} className="card-bg border-0 shadow-md rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                                <CardContent className="p-8 text-center flex flex-col items-center">
                                    <div className="mb-5">
                                        {feature.icon}
                                    </div>
                                    <h4 className="font-bold text-lg mb-3 text-foreground">
                                        {feature.title}
                                    </h4>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {feature.description}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;