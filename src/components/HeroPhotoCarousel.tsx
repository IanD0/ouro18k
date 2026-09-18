import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const SLIDE_DURATION = 5.2;

const slides = [
  {
    src: "/loja/interior-01.jpg",
    alt: "Entrada da OURO 18K BAHIA",
    eyebrow: "OURO18K BAHIA",
    title: "Nossa loja",
  },
  {
    src: "/loja/interior-03.jpg",
    alt: "Mesas de atendimento e vitrines da OURO 18K BAHIA",
    eyebrow: "Atendimento presencial",
    title: "Avaliação com calma",
  },
  {
    src: "/loja/interior-02.jpg",
    alt: "Recepção da OURO 18K BAHIA",
    eyebrow: "Ambiente reservado",
    title: "Você acompanha a análise",
  },
  {
    src: "/loja/atendimento.jpg",
    alt: "Sala de atendimento da OURO 18K BAHIA",
    eyebrow: "Av. Tancredo Neves, 909",
    title: "Atendimento em Salvador",
  },
];

const HeroPhotoCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const previousIndexRef = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    const currentImage = imageRefs.current[activeIndex];
    const previousImage = imageRefs.current[previousIndexRef.current];
    if (!root || !currentImage) return;

    const context = gsap.context(() => {
      imageRefs.current.forEach((image, index) => {
        if (image && index !== activeIndex && index !== previousIndexRef.current) {
          gsap.set(image, { autoAlpha: 0, clipPath: "inset(0 0 0 0)" });
        }
      });

      if (previousImage && previousIndexRef.current !== activeIndex) {
        gsap.to(previousImage, { autoAlpha: 0, scale: 0.98, duration: 0.65, ease: "power2.out" });
      }



      gsap.fromTo(
        currentImage,
        { autoAlpha: 1, scale: 1.08, clipPath: "inset(100% 0 0 0)" },
        { scale: 1, clipPath: "inset(0% 0 0 0)", duration: 0.9, ease: "power3.inOut" },
      );

      gsap.fromTo(captionRef.current, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.55, delay: 0.38, ease: "power2.out" });
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: SLIDE_DURATION,
          ease: "none",
          onComplete: () => setActiveIndex((index) => (index + 1) % slides.length),
        },
      );
    }, root);

    previousIndexRef.current = activeIndex;
    return () => context.revert();
  }, [activeIndex]);

  return (
    <div ref={rootRef} data-parallax-image className="hero-carousel relative h-[440px] w-full overflow-hidden rounded-[1.75rem] border border-[#ead28d]/20 bg-[#0c0a07] shadow-[0_30px_80px_rgba(0,0,0,0.45)] lg:h-[580px]">
      {slides.map((slide, index) => (
        <img
          key={slide.src}
          ref={(element) => { imageRefs.current[index] = element; }}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 h-full w-full object-cover object-center ${index === 0 ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />

      <div ref={captionRef} className="absolute bottom-7 left-7 max-w-[68%] text-white sm:bottom-9 sm:left-9">
        <p className="mb-2 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#ead28d] sm:text-xs">{slides[activeIndex].eyebrow}</p>
        <p className="text-xl font-medium tracking-[-0.03em] sm:text-3xl">{slides[activeIndex].title}</p>
      </div>

      <div className="absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2 rounded-full border border-white/10 bg-black/25 px-2 py-3 backdrop-blur-sm sm:right-6">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group flex h-12 items-center gap-2 px-1"
            aria-label={`Mostrar foto ${index + 1}: ${slide.title}`}
            aria-current={index === activeIndex ? "true" : undefined}
          >
            <span className="relative h-9 w-px overflow-hidden bg-white/20">
              {index === activeIndex && <span ref={progressRef} className="absolute inset-0 origin-top bg-[#e4bd4e]" />}
            </span>
            <span className={`text-[0.58rem] tabular-nums transition-colors ${index === activeIndex ? "text-[#f0d68c]" : "text-white/40 group-hover:text-white/70"}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default HeroPhotoCarousel;
