import React, { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !phone || !message) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Mensagem enviada!",
        description: "Recebemos sua mensagem.",
      });
      setName("");
      setPhone("");
      setMessage("");
      setIsSubmitting(false);
    }, 1500);
  };

  const whatsappNumber = "5571999954384"; // +55 71 99995-4384 (updated to match 71999954384)
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de fazer uma avaliação de ouro.");

  return (
    <section className="w-full py-16 sm:py-24 bg-gradient-to-br from-secondary to-black relative overflow-hidden" id="contato">
      <div className="absolute inset-0 bg-gold-radial opacity-20"></div>
      
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-12" data-reveal="up">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-secondary mr-2 text-xs font-semibold">07</span>
            <span>Contato</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-700"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div data-reveal="left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-white mb-6">
              Quer vender<br />seu ouro?
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Fale com a gente para tirar dúvidas ou combinar sua avaliação gratuita.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-medium py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              Falar no WhatsApp
            </a>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl" data-reveal="right">
            <h3 className="text-2xl font-display font-semibold text-secondary mb-6">
              Envie uma mensagem
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone / WhatsApp
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="(71) 99995-4384"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder="O que você quer avaliar?"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full button-primary inline-flex items-center justify-center gap-2"
              >
                {isSubmitting ? "Enviando..." : "Enviar mensagem"}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
