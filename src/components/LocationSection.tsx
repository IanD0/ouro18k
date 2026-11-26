import React from "react";
import { Clock, MapPin, Phone } from "lucide-react";

const LocationSection = () => {
  return (
    <section className="w-full bg-gray-50 py-16 sm:py-24" id="localizacao">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center" data-reveal="up">
          <h2 className="mb-4 font-display text-3xl font-semibold text-secondary sm:text-4xl lg:text-5xl">Onde estamos</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">Duas unidades em Salvador para atender você.</p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="grid grid-cols-5 gap-3" data-reveal="left" data-stagger>
            <div className="relative col-span-2 overflow-hidden rounded-2xl shadow-2xl">
              <img src="/loja/edificio-andre-guimaraes.jpg" alt="Edifício André Guimarães Business Center" className="h-[480px] w-full object-cover" data-parallax-image />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-5 pt-20">
                <p className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#e4c666]">Unidade Tancredo Neves</p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">Av. Tancredo Neves, 909</h3>
              </div>
            </div>

            <div className="relative col-span-3 overflow-hidden rounded-2xl bg-gray-200 shadow-2xl">
              <img src="/loja/vitoria-center.png" alt="Empresarial Victoria Center, unidade Barra" className="h-[480px] w-full object-cover object-center" data-parallax-image />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-5 pt-20">
                <p className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#e4c666]">Unidade Barra</p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">Victoria Center, loja 53</h3>
              </div>
            </div>
          </div>

          <div className="space-y-5" data-stagger>
            <article className="rounded-2xl border border-[#d4af37]/20 bg-white p-6 shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent"><MapPin className="h-6 w-6 text-secondary" /></div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a7770d]">Unidade Tancredo Neves</p>
                  <h3 className="mb-2 mt-1 font-display text-lg font-semibold text-secondary">André Guimarães Business Center</h3>
                  <p className="leading-relaxed text-gray-600">
                    Av. Tancredo Neves, 909<br />Salvador, Bahia
                    <span className="mt-2 block text-sm text-gray-500">Próximo ao Salvador Shopping. Prédio do restaurante Barbacoa.</span>
                  </p>
                  <div className="mt-4 flex items-start gap-2 text-sm text-gray-600"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#b88613]" /><span>Segunda a sexta: 09h às 18h<br />Sábado: 09h às 13h</span></div>
                  <a href="https://maps.google.com/?q=Avenida+Tancredo+Neves+909+Salvador" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-medium text-[#a7770d] transition-colors hover:text-[#7d5708]">Ver no mapa</a>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-[#d4af37]/35 bg-gradient-to-br from-[#fffaf0] to-white p-6 shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e7c65e] to-[#b98113]"><MapPin className="h-6 w-6 text-secondary" /></div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a7770d]">Unidade Barra</p>
                  <h3 className="mb-2 mt-1 font-display text-lg font-semibold text-secondary">Empresarial Victoria Center</h3>
                  <p className="leading-relaxed text-gray-600">
                    Loja 53, térreo<br />Bairro da Barra, Salvador
                    <span className="mt-2 block text-sm text-gray-500">Em frente ao Shopping Barra.</span>
                  </p>
                  <div className="mt-4 flex items-start gap-2 text-sm text-gray-600"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#b88613]" /><span>Segunda a sexta: 09h às 17h<br />Sábado: 09h às 12h</span></div>
                  <a href="https://maps.google.com/?q=Empresarial+Victoria+Center+Shopping+Barra+Salvador" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-medium text-[#a7770d] transition-colors hover:text-[#7d5708]">Ver no mapa</a>
                </div>
              </div>
            </article>

            <article className="rounded-2xl bg-[#17140e] p-5 text-white shadow-elegant">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d4af37]"><Phone className="h-5 w-5 text-secondary" /></div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#dabe68]">Contato</p>
                  <a href="https://wa.me/5571999954384" target="_blank" rel="noopener noreferrer" className="mt-1 block text-lg font-medium transition-colors hover:text-[#efd477]">WhatsApp: (71) 99995-4384</a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
