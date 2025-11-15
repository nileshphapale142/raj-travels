import { Card } from "@/components/ui/card";
import Image from "next/image";

const DreamDestinations = () => {
  const destinations = [
    {
      title: "Jammu & Kashmir",
      subtitle: "Kashmir, Vaishno Devi",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
    },
    {
      title: "Himanchal",
      subtitle: "Kullu Manali Shimla Dharmshala",
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&h=400&fit=crop"
    },
    {
      title: "Sikkim",
      subtitle: "Gangtok Darjeeling",
      image: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=600&h=400&fit=crop"
    },
    {
      title: "Uttrakhand",
      subtitle: "Nainital Rishikesh Gangotri",
      image: "https://images.unsplash.com/photo-1626621341517-bbf41ffa3974?w=600&h=400&fit=crop"
    },
    {
      title: "Kerala",
      subtitle: "Allepy Kovalam Kanyakumari",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&h=400&fit=crop"
    },
    {
      title: "Rajasthan",
      subtitle: "Jaipur Jodhpur Bikaner",
      image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&h=400&fit=crop"
    },
    {
      title: "Goa",
      subtitle: "Beaches and Nightlife",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=400&fit=crop"
    },
    {
      title: "Madhya Pradesh",
      subtitle: "Wildlife and Heritage",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop"
    },
    {
      title: "Karnataka",
      subtitle: "Mysore Bangalore Coorg",
      image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Dream Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Best Indian Tour Packages State Wise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, index) => (
            <Card 
              key={destination.title}
              className="group relative overflow-hidden border-0 shadow-elegant hover-scale animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image 
                  src={destination.image} 
                  alt={destination.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    width={1920}
                    height={800}
                />
                <div className="absolute inset-0 bg-gradient-overlay opacity-50 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold mb-1 group-hover:text-primary-glow transition-colors duration-300">
                  {destination.title}
                </h3>
                <p className="text-white/90 text-sm">
                  {destination.subtitle}
                </p>
              </div>
              
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

export default DreamDestinations;