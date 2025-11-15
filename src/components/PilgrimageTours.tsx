import kashiYatra from "@/assets/kashi-yatra.jpg";
import badrinathKedarnath from "@/assets/badrinath-kedarnath.jpg";
import kailashMansarovar from "@/assets/hero-slide-1.jpg"; // Using placeholder
import buddhistCircuit from "@/assets/hero-slide-2.jpg"; // Using placeholder
import pashupatinathNepal from "@/assets/hero-slide-3.jpg"; // Using placeholder
import jainPilgrimage from "@/assets/hero-slide-1.jpg"; // Using placeholder
import Image from "next/image";

const PilgrimageTours = () => {
  const tours = [
    {
      title: "Kashi Yatra",
      subtitle: "Raj Ayodhya Prayagraj Bodhgaya",
      image: kashiYatra
    },
    {
      title: "Badrinath-Kedarnath",
      subtitle: "Chardham Yatra",
      image: badrinathKedarnath
    },
    {
      title: "Kailash Mansarovar Yatra",
      subtitle: "Jyotirlings Tour",
      image: kailashMansarovar
    },
    {
      title: "Buddhist Circuit",
      subtitle: "Buddhist Pilgrimage Tour",
      image: buddhistCircuit
    },
    {
      title: "Pashupatinath Nepal",
      subtitle: "Kathmandu Nagarkot Pokhara",
      image: pashupatinathNepal
    },
    {
      title: "Jain Pilgrimage North",
      subtitle: "Raj Ayodhya Jaigarh Luknow",
      image: jainPilgrimage
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Pilgrimage Tours
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We all live in an age that belongs to the young at heart. Life that is becoming extremely fast, day.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <div 
              key={tour.title}
              className="group relative overflow-hidden rounded-xl shadow-elegant hover-scale animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image 
                  src={tour.image} 
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    width={1920}
                    height={800}
                />
                <div className="absolute inset-0 bg-gradient-overlay opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary-glow transition-colors duration-300">
                  {tour.title}
                </h3>
                <p className="text-white/90 text-sm">
                  {tour.subtitle}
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
  );
};

export default PilgrimageTours;