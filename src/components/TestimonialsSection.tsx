import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    content: "Avaliaram minhas joias com transparência e pagaram na hora. Volto quando precisar.",
    author: "Maria Santos",
    role: "Cliente desde 2022",
    rating: 5
  },
  {
    content: "Foi a melhor cotação que encontrei em Salvador. O atendimento foi tranquilo e reservado.",
    author: "João Pedro",
    role: "Cliente desde 2021",
    rating: 5
  },
  {
    content: "Eu estava com receio no começo. Explicaram a avaliação e a negociação foi rápida.",
    author: "Ana Paula",
    role: "Cliente desde 2023",
    rating: 5
  }
];

const TestimonialsSection = () => {
  return (
    <section className="w-full py-16 sm:py-24 bg-white" id="depoimentos">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-16" data-reveal="up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-secondary mb-4">
            Quem já negociou com a gente
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Relatos de clientes da OURO 18K BAHIA.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8" data-stagger>
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-8 rounded-xl"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-display font-semibold text-secondary">
                  {testimonial.author}
                </p>
                <p className="text-sm text-gray-500">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
