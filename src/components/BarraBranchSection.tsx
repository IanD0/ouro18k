import React from "react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";

const BarraBranchSection = () => {
  return (
    <section id="unidade-barra" className="relative scroll-mt-24 overflow-hidden bg-[#120f09] py-16 text-white sm:py-20" aria-labelledby="barra-title">
      <div className="gold-mesh-animated pointer-events-none absolute inset-0 opacity-40" />
      <div className="footer-gold-orb pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#d4af37]/20 blur-[100px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-[#d4af37]/30 bg-gradient-to-br from-[#2a2111]/95 via-[#17130c]/95 to-black shadow-[0_32px_90px_rgba(0,0,0,0.35)]" data-reveal="scale">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[360px] overflow-hidden lg:min-h-[520px]">
              <img
                src="/loja/vitoria-center.png"
                alt="Empresarial Victoria Center, unidade OURO 18K BAHIA na Barra"
                className="absolute inset-0 h-full w-full object-cover object-center"
                data-parallax-image
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/10 lg:bg-gradient-to-r lg:from-transparent lg:to-[#17130c]/45" />
              <div className="absolute bottom-6 left-6 rounded-full border border-[#efd477]/35 bg-black/55 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#efd477] backdrop-blur-md">
                Próximo ao Shopping Barra
              </div>
            </div>

            <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-14" data-reveal="right">
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#e7ca75]">
                <span className="h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.9)]" />
                Unidade Barra
              </div>

              <h2 id="barra-title" className="max-w-xl text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                Atendimento no Empresarial Victoria Center
              </h2>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10"><MapPin className="h-5 w-5 text-[#e7ca75]" /></span>
                  <div>
                    <p className="text-lg font-medium text-white">Loja 53, térreo</p>
                    <p className="mt-1 leading-relaxed text-stone-300">Bairro da Barra, em frente ao Shopping Barra.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10"><Clock className="h-5 w-5 text-[#e7ca75]" /></span>
                  <div className="grid gap-x-8 gap-y-2 text-stone-300 sm:grid-cols-2">
                    <p>Segunda a sexta<br /><strong className="font-medium text-white">09h às 17h</strong></p>
                    <p>Sábado<br /><strong className="font-medium text-white">09h às 12h</strong></p>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Empresarial+Victoria+Center+Shopping+Barra+Salvador"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#c99722] to-[#efd068] px-6 py-3 font-medium text-[#1d1709] shadow-[0_12px_28px_rgba(212,175,55,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(212,175,55,0.3)]"
              >
                Abrir localização <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BarraBranchSection;
