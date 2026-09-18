import React from "react";
import { MapPin, Clock, Phone } from "lucide-react";

const LocationSection = () => {
  return (
    <section className="w-full py-16 sm:py-24 bg-gray-50" id="localizacao">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-12" data-reveal="up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-secondary mb-4">
            Onde estamos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Na Av. Tancredo Neves, próximo ao Salvador Shopping.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="grid grid-cols-5 gap-3" data-reveal="left" data-stagger>
            <div className="relative col-span-2 overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/loja/edificio-andre-guimaraes.jpg"
                alt="Edifício André Guimarães Business Center"
                className="h-[420px] w-full object-cover"
                data-parallax-image
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                <h3 className="font-display text-lg font-semibold text-white">OURO 18K BAHIA</h3>
                <p className="mt-1 text-sm text-gray-200">Av. Tancredo Neves, 909</p>
              </div>
            </div>
            <div className="col-span-3 overflow-hidden rounded-2xl bg-gray-200">
              <img
                src="/loja/vitoria-center.png"
                alt="Victoria Center em Salvador"
                className="h-[420px] w-full object-cover object-center"
                data-parallax-image
              />
            </div>
          </div>

          <div className="space-y-6" data-stagger>
            <div className="bg-white p-6 rounded-xl shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-secondary text-lg mb-2">Endereço</h3>
                  <p className="text-gray-600">
                    Av. Tancredo Neves, 909<br />
                    Edifício André Guimarães Business Center<br />
                    Salvador - Bahia<br />
                    <span className="text-sm mt-2 block text-gray-500">
                      Referência: Prédio do restaurante Barbacoa<br />
                      Próximo ao Salvador Shopping
                    </span>
                  </p>
                  <a 
                    href="https://maps.google.com/?q=Avenida+Tancredo+Neves+909+Salvador" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-primary hover:text-accent font-medium transition-colors"
                  >
                    Ver no mapa
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-secondary text-lg mb-2">Horário de Funcionamento</h3>
                  <p className="text-gray-600">
                    Segunda a Sexta: 09h às 18h<br />
                    Sábados: 09h às 13h<br />
                    Domingo: Fechado
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-secondary text-lg mb-2">Contato</h3>
                  <p className="text-gray-600">
                    <strong>WhatsApp:</strong> (71) 99995-4384
                  </p>
                  <a 
                    href="https://wa.me/5571999954385" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-primary hover:text-accent font-medium transition-colors"
                  >
                    Enviar mensagem
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
