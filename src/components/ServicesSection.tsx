import React from "react";
import { Scale, TrendingUp, Shield, Clock, Award, Users } from "lucide-react";

const services = [
  {
    icon: Scale,
    title: "Avaliação da peça",
    description: "Pesagem e análise do ouro feitas na sua frente."
  },
  {
    icon: TrendingUp,
    title: "Cotação do dia",
    description: "A proposta considera a cotação atual do ouro 18K."
  },
  {
    icon: Shield,
    title: "Atendimento reservado",
    description: "Um espaço discreto para conversar e avaliar suas peças."
  },
  {
    icon: Clock,
    title: "Pagamento na hora",
    description: "Se aceitar a proposta, o pagamento é feito no atendimento."
  },
  {
    icon: Award,
    title: "Análise de pureza",
    description: "Verificamos a autenticidade e a pureza do ouro."
  },
  {
    icon: Users,
    title: "Atendimento direto",
    description: "Tiramos suas dúvidas antes de você tomar uma decisão."
  }
];

const ServicesSection = () => {
  return (
    <section className="w-full py-16 sm:py-24 bg-gray-50" id="servicos">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-16" data-reveal="up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-secondary mb-4">
            Como cuidamos da sua avaliação
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tudo é explicado antes da negociação.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" data-stagger>
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm transition-shadow duration-300 hover:shadow-elegant group"
              >
                <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
