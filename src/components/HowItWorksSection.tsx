import React from "react";
import { MapPin, Scale, DollarSign, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    number: "01",
    title: "Venha à loja",
    description: "Estamos na Av. Tancredo Neves, perto do Salvador Shopping."
  },
  {
    icon: Scale,
    number: "02",
    title: "Avaliação gratuita",
    description: "Pesamos e analisamos suas peças no atendimento."
  },
  {
    icon: DollarSign,
    number: "03",
    title: "Conheça a proposta",
    description: "A oferta é calculada com a cotação atual do ouro 18K."
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Pagamento imediato",
    description: "Ao aceitar a proposta, você recebe no mesmo momento."
  }
];

const HowItWorksSection = () => {
  return (
    <section className="w-full bg-[#fffdf8] py-16 sm:py-24" id="como-funciona">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-16" data-reveal="up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-secondary mb-4">
            Como funciona a avaliação
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Você conhece a proposta antes de decidir.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16" data-stagger>
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-[#d4af37]/35 bg-gradient-to-br from-[#fff9e8] via-white to-[#f7ecd0] p-8 shadow-[0_12px_35px_rgba(139,103,18,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#d4af37]/70 hover:shadow-[0_18px_42px_rgba(139,103,18,0.15)]">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#9c7010] via-[#e4bd4e] to-[#9c7010]" />
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#d4af37]/10 blur-2xl transition group-hover:bg-[#d4af37]/20" />
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/45 bg-gradient-to-br from-[#f8dc7b] to-[#c8951f] shadow-[0_8px_20px_rgba(180,130,25,0.22)]">
                      <Icon className="h-6 w-6 text-[#211a0a]" />
                    </div>
                    <span className="bg-gradient-to-b from-[#c58d16] to-[#8d6513] bg-clip-text font-display text-4xl font-semibold text-transparent">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto" data-reveal="scale">
          <img
            src="/loja/interior-02.jpg"
            alt="Recepção da OURO 18K BAHIA"
            className="w-full h-[420px] object-cover object-center"
            data-parallax-image
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end p-8">
            <div className="text-white">
              <h3 className="text-2xl font-display font-semibold mb-2">
                Avaliação feita na loja
              </h3>
              <p className="text-gray-200">
                Usamos balanças profissionais e ferramentas de análise em cada avaliação.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
