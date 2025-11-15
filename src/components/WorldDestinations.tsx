import { Card } from "@/components/ui/card";
import Image from "next/image";

const WorldDestinations = () => {
  const destinations = [
    {
      title: "Nepal Tour Packages",
      subtitle: "Kathmandu, Pokhara, Chitwan",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=600&fit=crop"
    },
    {
      title: "Bangkok Tour Packages",
      subtitle: "Bangkok Pattaya",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
    },
    {
      title: "Dubai & Middle East",
      subtitle: "Dubai, UAE, Sharjah",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Dream Places to Go in the World
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Best Tour Packages Outside India
          </p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {destinations.map((destination, index) => (
            <Card 
              key={destination.title}
              className="group relative overflow-hidden border-0 shadow-elegant hover-scale animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image 
                  src={destination.image} 
                  alt={destination.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    width={1920}
                    height={800}
                />
                <div className="absolute inset-0 bg-gradient-overlay opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary-glow transition-colors duration-300">
                  {destination.title}
                </h3>
                <p className="text-white/90">
                  {destination.subtitle}
                </p>
              </div>
              
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorldDestinations;