import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const OtherServices = () => {
  const services = [
    {
      title: "Rent a Car",
      description: "The preservation of human life is the ultimate value, a pillar of ethics and the foundation.",
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop"
    },
    {
      title: "Cruise Booking",
      description: "I was always somebody who felt quite sorry for myself, what I had not got compared.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop"
    },
    {
      title: "To Do List",
      description: "The following article covers a topic that has recently moved to center stage at least it seems.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop"
    },
    {
      title: "Food Features",
      description: "There are many kinds of narratives and organizing principles. Science is driven by evidence.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Other issues we can help you with
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We all live in an age that belongs to the young at heart. Life that is.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="glass-card border-0 shadow-elegant hover-scale animate-fade-in overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  width={1920}
                  height={800}
                />
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherServices;