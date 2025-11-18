import { Button } from "@/components/ui/button";
import Image from "next/image";
import CallNowButton from "./CallNowButton";

const CustomPackage = () => {
  return (
    <section className="py-20 bg-gradient-subtle relative overflow-hidden">
      <div className="absolute inset-0">
        <Image 
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=800&fit=crop" 
          alt="Custom package background"
          className="w-full h-full object-cover"
            width={1920}
            height={800}
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-80"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white animate-fade-in">
              <h2 className="text-4xl font-bold mb-6">
                Did not find your Package?
              </h2>
              <h3 className="text-2xl font-semibold mb-6 text-primary-glow">
                Feel free to ask us.
              </h3>
              <h4 className="text-xl mb-6">
                We&apos;ll make it for you
              </h4>
              
              <p className="text-white/90 leading-relaxed mb-8">
                Inappropriate behavior is often laughed off as &quot;boys will be boys,&quot; women face higher conduct standards especially in 
                the workplace. That&apos;s why it&apos;s crucial that, as women, our behavior on the job is beyond reproach. inappropriate 
                behavior is often laughed.
              </p>
              
              {/* <Button 
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 font-semibold px-8 py-3 rounded-md transition-all duration-300"
              >
                CALL US
              </Button> */}
                          <CallNowButton className="w-1/2 bg-foreground text-background hover:bg-foreground/90 font-semibold px-8 py-3 rounded-md transition-all duration-300" showIcon={true}/>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              {/* Right side can be used for an image or form if needed */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomPackage;