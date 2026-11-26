import React, { useEffect, useRef } from "react";
import { ArrowUpRight, CircleDollarSign, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { formatGoldPrice, formatGoldUpdate, useGoldRate } from "@/hooks/useGoldRate";

gsap.registerPlugin(ScrollTrigger);

const GoldMarketSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { rate } = useGoldRate();

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from("[data-gold-reveal]", {
        y: 28,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });

      gsap.to(orbitRef.current, { rotation: 360, duration: 28, repeat: -1, ease: "none" });
      gsap.to(glowRef.current, { scale: 1.14, opacity: 0.78, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, sectionRef);

    return () => context.revert();
  }, []);

  const price = rate ? formatGoldPrice(rate.value) : "Carregando…";
  const updatedAt = rate ? formatGoldUpdate(rate.updatedAt) : "ao vivo";

  return (
    <section ref={sectionRef} className="animated-gold-surface animated-gold-surface-reverse relative overflow-hidden py-16 sm:py-20" aria-labelledby="cotacao-title">
      <div className="gold-mesh-animated pointer-events-none absolute inset-0 opacity-60" />
      <div ref={glowRef} className="absolute -left-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#d4af37]/20 blur-[100px]" />
      <div className="container relative grid items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <div data-gold-reveal className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#e2c573]">
            <span className="h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_14px_rgba(212,175,55,1)]" />
            Cotação de referência
          </div>
          <h2 id="cotacao-title" data-gold-reveal className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
            Acompanhe o ouro com clareza.
          </h2>
          <p data-gold-reveal className="mt-5 max-w-lg text-base leading-relaxed text-stone-300 sm:text-lg">
            Um valor de referência atualizado com a cotação internacional do ouro e o câmbio do dia, para você chegar mais seguro à avaliação.
          </p>
          <a data-gold-reveal href="#contato" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#f0d68c] transition-colors hover:text-white">
            Solicitar uma avaliação <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div data-gold-reveal className="relative mx-auto w-full max-w-md rounded-[2rem] border border-[#e6c969]/25 bg-gradient-to-br from-[#2a2213] via-[#17130c] to-black p-7 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-9">
          <div ref={orbitRef} className="pointer-events-none absolute inset-5 rounded-full border border-dashed border-[#d4af37]/35" />
          <div className="pointer-events-none absolute inset-12 rounded-full border border-[#d4af37]/20" />
          <div className="relative flex items-start justify-between">
            <div className="rounded-2xl border border-[#d4af37]/30 bg-[#d4af37]/10 p-3 text-[#f0d68c]"><CircleDollarSign className="h-6 w-6" /></div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-stone-400"><Sparkles className="h-3.5 w-3.5 text-[#d4af37]" /> Mercado internacional</div>
          </div>
          <div className="relative mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e2c573]">Ouro 18K · referência por grama</p>
            <p className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">{price}</p>
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-sm">
              <span className="text-stone-400">Atualizado às {updatedAt}</span>
              <span className="font-medium text-[#f0d68c]">XAU / BRL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoldMarketSection;
