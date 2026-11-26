import React from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="animated-gold-surface relative w-full overflow-hidden text-white">
      <div className="gold-mesh-animated pointer-events-none absolute inset-0 opacity-45" />
      <div className="footer-gold-orb pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-[#d4af37]/15 blur-[100px]" />
      <div className="container relative mx-auto px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-14 flex flex-col gap-6 rounded-[1.75rem] border border-[#d4af37]/25 bg-white/[0.035] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8" data-reveal="scale">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#dabe68]">Atendimento em Salvador</p>
            <h2 className="max-w-2xl text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">Quer saber quanto valem suas peças?</h2>
            <p className="mt-2 text-sm text-stone-400">Faça uma avaliação gratuita e conheça a proposta antes de decidir.</p>
          </div>
          <a href="#contato" className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c99722] to-[#efd068] px-6 py-3 font-semibold text-[#1d1709] shadow-[0_12px_28px_rgba(212,175,55,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(212,175,55,0.3)]">
            Avaliar meu ouro <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_1.15fr_0.9fr] lg:gap-8" data-stagger>
          <div>
            <div className="mb-5 flex items-center gap-4">
              <div className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full border border-[#d4af37]/45 bg-black shadow-[0_0_35px_rgba(212,175,55,0.13)]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f4dc91]/15 to-transparent" />
                <img 
                  src="/ouro18k/logo.jpg" 
                  alt="OURO 18K BAHIA" 
                  className="relative h-full w-full rounded-full object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-semibold tracking-[0.1em] text-[#f0d68c]">OURO18K</p>
                <p className="text-sm font-medium tracking-[0.16em] text-stone-400">BAHIA</p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-stone-400">
              Compra e avaliação de ouro 18K em Salvador, com atendimento reservado.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-[#dfc77c]">Navegação</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#inicio" className="text-stone-400 transition-colors hover:text-[#f0d68c]">Início</a></li>
              <li><a href="#sobre" className="text-stone-400 transition-colors hover:text-[#f0d68c]">Sobre nós</a></li>
              <li><a href="#servicos" className="text-stone-400 transition-colors hover:text-[#f0d68c]">Serviços</a></li>
              <li><a href="#como-funciona" className="text-stone-400 transition-colors hover:text-[#f0d68c]">Como funciona</a></li>
              <li><a href="#localizacao" className="text-stone-400 transition-colors hover:text-[#f0d68c]">Localização</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-[#dfc77c]">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-stone-400">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d4af37]/25 bg-[#d4af37]/10"><Phone className="h-4 w-4 text-[#dfc77c]" /></span>
                <a href="tel:+5571999954384" className="pt-1.5 transition-colors hover:text-[#f0d68c]">(71) 99995-4384</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-400">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d4af37]/25 bg-[#d4af37]/10"><MapPin className="h-4 w-4 text-[#dfc77c]" /></span>
                <span className="leading-relaxed"><strong className="font-medium text-stone-200">Tancredo Neves</strong><br />Av. Tancredo Neves, 909<br />André Guimarães Business Center</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-400">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d4af37]/25 bg-[#d4af37]/10"><MapPin className="h-4 w-4 text-[#dfc77c]" /></span>
                <span className="leading-relaxed"><strong className="font-medium text-stone-200">Barra</strong><br />Empresarial Victoria Center<br />Loja 53, térreo<br />Em frente ao Shopping Barra</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-[#dfc77c]">Horário</h3>
            <ul className="text-sm text-stone-400">
              <li className="flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d4af37]/25 bg-[#d4af37]/10"><Clock className="h-4 w-4 text-[#dfc77c]" /></span>
                <div className="space-y-3 leading-relaxed">
                  <p><strong className="font-medium text-stone-200">Tancredo Neves</strong><br />Seg. a sex.: 09h às 18h<br />Sábado: 09h às 13h</p>
                  <p><strong className="font-medium text-stone-200">Barra</strong><br />Seg. a sex.: 09h às 17h<br />Sábado: 09h às 12h</p>
                  <p>Domingo: fechado</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#d4af37]/15 pt-7 text-center sm:flex-row sm:text-left" data-reveal="up">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} OURO 18K BAHIA. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
            <a href="https://metalpriceapi.com" target="_blank" rel="noopener noreferrer" className="text-xs text-stone-500 transition-colors hover:text-[#dabe68]">Cotações: MetalpriceAPI</a>
            <a href="#inicio" className="text-xs font-medium uppercase tracking-[0.14em] text-[#dabe68] transition-colors hover:text-white">Voltar ao início ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
