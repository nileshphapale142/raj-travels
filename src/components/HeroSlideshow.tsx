"use client"

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroSlide1 from "@/assets/hero-slide-1.jpg";
import heroSlide2 from "@/assets/hero-slide-2.jpg";
import heroSlide3 from "@/assets/hero-slide-3.jpg";
import Image from "next/image";


const slides = [
  {
    image: heroSlide1,
    title: "Raj CAB",
    subtitle: "RANKED NO.1 BY GOOGLE SINCE 2014",
    description: "The world is a book and those who do not travel read only one page. Travel with us and we will prove that it's never been easier, safer, or more fun"
  },
  {
    image: heroSlide2,
    title: "PREMIUM TRAVEL",
    subtitle: "COMFORTABLE & RELIABLE SERVICE",
    description: "Experience luxury travel with our fleet of modern vehicles and professional drivers for all your transportation needs"
  },
  {
    image: heroSlide3,
    title: "CULTURAL TOURS",
    subtitle: "EXPLORE HERITAGE & TRADITIONS",
    description: "Discover the rich cultural heritage and ancient traditions with our specialized tour packages and expert guides"
  }
];

const HeroSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);


  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsAnimating(false);
    }, 500);
  }, [isAnimating]);

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 6000);

        return () => clearInterval(timer);
    }, [currentSlide, nextSlide]);


  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setIsAnimating(false);
    }, 500);
  }, [isAnimating]);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsAnimating(false);
    }, 500);
  }, [isAnimating, currentSlide]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            index === currentSlide 
              ? 'opacity-100 scale-100' 
              : 'opacity-0 scale-105'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            width={1920}
            height={800}
          />
          <div className="absolute inset-0 bg-gradient-overlay" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen pt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`transition-all duration-1000 ease-out ${
                  index === currentSlide
                    ? 'opacity-100 transform translate-y-0'
                    : 'opacity-0 transform translate-y-8'
                }`}
              >
                {index === currentSlide && (
                  <>
                    <p className="text-primary font-semibold text-lg mb-4 tracking-wider">
                      {slide.subtitle}
                    </p>
                    <h1 className="text-white text-6xl md:text-7xl font-bold mb-6 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-white/90 text-xl md:text-2xl mb-8 max-w-2xl leading-relaxed">
                      {slide.description}
                    </p>
                    <Button className="btn-hero text-lg">
                      GET STARTED
                    </Button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        onClick={prevSlide}
        disabled={isAnimating}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 text-white hover:text-primary hover:bg-white/10 disabled:opacity-50"
      >
        <ChevronLeft className="w-8 h-8" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={nextSlide}
        disabled={isAnimating}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 text-white hover:text-primary hover:bg-white/10 disabled:opacity-50"
      >
        <ChevronRight className="w-8 h-8" />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            disabled={isAnimating}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-primary scale-125'
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlideshow;