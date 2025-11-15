import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import swiftDzire from "@/assets/swift-dzire.jpg";
import hondaAmaze from "@/assets/honda-amaze.jpg";
import marutiErtiga from "@/assets/hero-slide-1.jpg"; // Using placeholder
import boleroNeo from "@/assets/hero-slide-2.jpg"; // Using placeholder
import innovaCrysta from "@/assets/hero-slide-3.jpg"; // Using placeholder
import tempoTraveller from "@/assets/hero-slide-1.jpg"; // Using placeholder
import Image from "next/image";
import CallNowButton from "./CallNowButton";

const TaxiRental = () => {
  const cars = [
    {
      name: "SWIFT DZIRE",
      image: swiftDzire,
      rates: [
        { service: "Airport Transfer", price: "Rs. 900" },
        { service: "8 hr / 80 KM", price: "Rs. 1,800" },
        { service: "Full Day / 200 KM", price: "Rs. 2,200" },
        { service: "Outstation Run (Min.250KM/Day)", price: "Rs. 11 / KM" }
      ]
    },
    {
      name: "HONDA AMAZE",
      image: hondaAmaze,
      rates: [
        { service: "Airport Transfer", price: "Rs. 1,000" },
        { service: "8 hr / 80 KM", price: "Rs. 2,000" },
        { service: "Full Day / 200 KM", price: "Rs. 2,400" },
        { service: "Outstation Run (Min.250KM/Day)", price: "Rs. 12 / KM" }
      ]
    },
    {
      name: "MARUTI ERTIGA",
      image: marutiErtiga,
      rates: [
        { service: "Airport Transfer", price: "Rs. 1,200" },
        { service: "8 hr / 80 KM", price: "Rs. 2,200" },
        { service: "Full Day / 200 KM", price: "Rs. 3,000" },
        { service: "Outstation Run (Min.250KM/Day)", price: "Rs. 15 / KM" }
      ]
    },
    {
      name: "BOLERO NEO",
      image: boleroNeo,
      rates: [
        { service: "Airport Transfer", price: "Rs. 1,200" },
        { service: "8 hr / 80 KM", price: "Rs. 2,200" },
        { service: "Full Day / 200 KM", price: "Rs. 3,000" },
        { service: "Outstation Run (Min.250KM/Day)", price: "Rs. 15 / KM" }
      ]
    },
    {
      name: "INNOVA CRYSTA",
      image: innovaCrysta,
      rates: [
        { service: "Airport Transfer", price: "Rs. 1,400" },
        { service: "8 hr / 80 KM", price: "Rs. 2,400" },
        { service: "Full Day / 200 KM", price: "Rs. 3,600" },
        { service: "Outstation Run (Min.250KM/Day)", price: "Rs. 18 / KM" }
      ]
    },
    {
      name: "TEMPO TRAVELLER",
      image: tempoTraveller,
      rates: [
        { service: "Airport Transfer", price: "Rs. 2,500" },
        { service: "8 hr / 80 KM", price: "Rs. 4,000" },
        { service: "Full Day / 200 KM", price: "Rs. 5,000" },
        { service: "Outstation Run (Min.250KM/Day)", price: "Rs. 25 / KM" }
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
                      Raj Taxi Rental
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
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="font-semibold text-foreground">Inside City</div>
                    <div className="font-semibold text-foreground">Rate</div>
                  </div>
                  
                  {car.rates.map((rate, rateIndex) => (
                    <div key={rateIndex} className="grid grid-cols-2 gap-4 text-sm border-b border-border/50 pb-2">
                      <div className="text-muted-foreground">{rate.service}</div>
                      <div className="text-primary font-semibold text-center">{rate.price}</div>
                    </div>
                  ))}
                </div>
                
                <CallNowButton showIcon={true} className="mt-6" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TaxiRental;