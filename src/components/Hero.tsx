import React, { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import HeroPhotoCarousel from "@/components/HeroPhotoCarousel";

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {

    const context = gsap.context(() => {
      gsap.from("[data-hero-copy]", { y: 24, autoAlpha: 0, duration: 0.75, stagger: 0.12, ease: "power3.out", delay: 0.12 });
      gsap.from("[data-hero-image]", { x: 28, autoAlpha: 0, duration: 0.9, ease: "power3.out", delay: 0.25 });
    }, sectionRef);
    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef}
      className="animated-gold-surface relative overflow-hidden" 
      id="inicio"
      style={{
        padding: '170px 20px 96px'
      }}
    >
      <div className="gold-mesh-animated pointer-events-none absolute inset-0" />
      <div className="gold-orb gold-orb-one pointer-events-none" />
      <div className="gold-orb gold-orb-two pointer-events-none" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#15120c] to-transparent" />
      
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h1 data-hero-copy className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-semibold text-white leading-tight mb-6">
              Ouro 18K por <span className="text-yellow-400">R$ 900,00 a grama</span>
            </h1>
            
            <p data-hero-copy className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Compra e venda de ouro 18K em Salvador, com avaliação gratuita e pagamento na hora.
            </p>

            <div data-hero-copy className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#contato" 
                className="button-primary inline-flex items-center justify-center group"
              >
                Avalie seu ouro
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a 
                href="#como-funciona" 
                className="button-secondary inline-flex items-center justify-center text-white border-white hover:bg-white hover:text-secondary"
              >
                Como funciona
              </a>
            </div>
          </div>
          
          <div data-hero-image className="w-full lg:w-1/2 relative">
            <HeroPhotoCarousel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
