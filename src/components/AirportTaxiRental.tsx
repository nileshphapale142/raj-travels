import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import swiftDzire from "@/assets/swift-dzire.jpg";
import hondaAmaze from "@/assets/honda-amaze.jpg";
import marutiErtiga from "@/assets/hero-slide-1.jpg"; // Using placeholder
import boleroNeo from "@/assets/hero-slide-2.jpg"; // Using placeholder
import innovaCrysta from "@/assets/hero-slide-3.jpg"; // Using placeholder
import tempoTraveller from "@/assets/hero-slide-1.jpg"; // Using placeholder
import Image from "next/image";
import { Tag } from "lucide-react";
import CallNowButton from "./CallNowButton";

const AirportTaxiRental = () => {
    const cars = [
        {
            name: "SWIFT DZIRE",
            image: swiftDzire,
            price: "Rs. 900",
        },
        {
            name: "HONDA AMAZE",
            image: hondaAmaze,
            price: "Rs. 1,000",
        },
        {
            name: "MARUTI ERTIGA",
            image: marutiErtiga,
            price: "Rs. 1,200"
        },
        {
            name: "BOLERO NEO",
            image: boleroNeo,
            price: "Rs. 1,200"
        },
        {
            name: "INNOVA CRYSTA",
            image: innovaCrysta,
            price: "Rs. 1,400"
        },
        {
            name: "TEMPO TRAVELLER",
            image: tempoTraveller,
            price: "Rs. 2,500"
        }
    ];

    return (
        <section className="py-20 bg-gradient-subtle">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl font-bold text-foreground mb-4">
                        Raj Airport Prepaid Taxi
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Raj CAB provides best cars with neat and clean drivers.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cars.map((car, index) => (
                        <Card
                            key={car.name}
                            className="glass-card border-0 shadow-elegant overflow-hidden hover-scale animate-fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="aspect-video overflow-hidden">
                                <Image
                                    src={car.image}
                                    alt={car.name}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                    width={1920}
                                    height={800}
                                />
                            </div>

                            <CardContent className="p-6">
                                <h3 className="text-xl font-bold text-center mb-6 text-foreground">
                                    {car.name}
                                </h3>

                                <div className="space-y-4 border-t border-border/20 pt-4">
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Tag className="w-4 h-4 text-primary" />
                                            <span className="font-semibold text-xl">Airport Fare</span>
                                        </div>
                                        <span className="text-xl font-bold text-primary">{car.price}</span>
                                    </div>
                                </div>

                                <CallNowButton className="mt-6" showIcon={true} />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AirportTaxiRental;