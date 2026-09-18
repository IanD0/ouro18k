import React from "react";

const AboutSection = () => {
  return (
    <section className="w-full py-16 sm:py-24 bg-white" id="sobre">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative overflow-hidden rounded-2xl" data-reveal="left">
            <img 
              src="/loja/atendimento.jpg" 
              alt="Sala de atendimento da OURO 18K BAHIA"
              className="w-full h-[500px] object-cover rounded-2xl shadow-elegant"
              data-parallax-image
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 blur-3xl rounded-full -z-10"></div>
          </div>

          <div data-reveal="right">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-secondary mb-6">
              Ouro 18K em Salvador
            </h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              A <strong>OURO 18K BAHIA</strong> compra e vende ouro 18K em Salvador. Há mais de dez anos, atendemos quem quer entender o valor das próprias peças antes de negociar.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Fazemos a pesagem e a análise de cada peça com equipamentos próprios. Você acompanha a avaliação e recebe uma proposta antes de decidir.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8" data-stagger>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-3xl font-semibold text-primary mb-2">+10</div>
                <div className="text-sm text-gray-600">anos no mercado</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-3xl font-semibold text-primary mb-2">100%</div>
                <div className="text-sm text-gray-600">foco no atendimento</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
