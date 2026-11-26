import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { formatGoldPrice, formatGoldUpdate, useGoldRate } from "@/hooks/useGoldRate";

const navigationLinks = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Localização", href: "#localizacao" },
  { label: "Nossa loja", href: "#loja" },
  {
    label: "WhatsApp",
    href: "https://wa.me/5571999954384?text=Ol%C3%A1%2C%20gostaria%20de%20avaliar%20meu%20ouro.",
    external: true,
  },
  { label: "Instagram", href: "https://www.instagram.com/ouro18kba/", external: true },
] as const;

const googleReviewsUrl =
  "https://www.google.com/maps/search/?api=1&query=OURO+18K+BAHIA+Salvador+BA";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { rate: goldRate, isLoading: isGoldRateLoading, error: goldRateError } = useGoldRate();
  const ouncePrice = goldRate
    ? new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 0,
      }).format(goldRate.value * 31.1034768)
    : null;

  const tickerItems = goldRate
    ? ([
        `Ouro ${formatGoldPrice(goldRate.value)} / g`,
        goldRate.metalsUsd.silver && `Prata ${new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD" }).format(goldRate.metalsUsd.silver)}`,
        goldRate.metalsUsd.platinum && `Platina ${new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD" }).format(goldRate.metalsUsd.platinum)}`,
        goldRate.metalsUsd.palladium && `Paládio ${new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD" }).format(goldRate.metalsUsd.palladium)}`,
        `Onça de ouro ${ouncePrice}`,
        `Cotação de ${formatGoldUpdate(goldRate.updatedAt)}`,
      ].filter((item): item is string => Boolean(item)))
    : ["Atualizando a cotação do ouro"];


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (isMenuOpen) {
      toggleMenu();
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-500 ${
        isScrolled
          ? "border-[#d4af37]/20 bg-[#090806]/90 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          : "border-transparent bg-transparent shadow-none"
      }`}
    >
      <div className={`header-gold-glow pointer-events-none absolute inset-0 transition-opacity duration-500 ${isScrolled ? "opacity-50" : "opacity-0"}`} />
      <nav className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? "h-[62px]" : "h-[76px]"}`}>
          <div
            onClick={scrollToTop}
            className="nav-animate-in group flex cursor-pointer items-center gap-3 leading-none"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-[#d4af37]/35 bg-[#d4af37]/[0.08] shadow-[inset_0_0_20px_rgba(212,175,55,0.08)] transition-colors group-hover:border-[#d4af37]/65">
              <span className="absolute inset-0 bg-gradient-to-br from-[#f4dc91]/10 to-transparent" />
              <img
                src="/ouro18k/logo.jpg"
                alt="OURO 18K BAHIA"
                className="relative h-8 w-8 rounded-full object-contain"
              />
            </span>
            <span className="whitespace-nowrap font-display text-[0.82rem] font-medium tracking-[0.1em] text-[#f2dda0] sm:text-[1.25rem] sm:tracking-[0.11em]">
              OURO18K BAHIA
            </span>
          </div>

          <div className="hidden items-center gap-4 xl:flex 2xl:gap-6">
            {navigationLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="nav-animate-in nav-link-luxury"
                style={{ animationDelay: `${80 + index * 80}ms` }}
              >
                {link.label}{link.external && <span aria-hidden="true"> ↗</span>}
              </a>
            ))}
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-animate-in group inline-flex items-center gap-2 rounded-full border border-[#f3d77e]/60 bg-gradient-to-r from-[#d4af37] to-[#f1cf65] px-5 py-2.5 text-sm font-medium text-[#211b0d] shadow-[0_8px_24px_rgba(212,175,55,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(212,175,55,0.28)]"
              style={{ animationDelay: "480ms" }}
            >
              Avaliações Google <span className="transition-transform group-hover:translate-x-0.5">↗</span>
            </a>
          </div>

          <button
            onClick={toggleMenu}
            className="nav-animate-in z-50 grid h-11 w-11 place-items-center rounded-full border border-[#d4af37]/35 text-[#ead28d] transition hover:bg-[#d4af37]/10 xl:hidden"
            style={{ animationDelay: "80ms" }}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div
          className="market-ticker h-9 overflow-hidden border-t border-white/[0.07] text-[0.66rem] font-normal tracking-[0.04em] text-stone-300 sm:text-[0.7rem]"
          aria-label={tickerItems.join(". ")}
        >
          <div className="market-ticker-track h-full" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div key={copy} className="market-ticker-group">
                <span className="market-refresh-label">
                  <span className="market-live-dot" />
                  {isGoldRateLoading ? "Atualizando cotações" : goldRateError && !goldRate ? "Cotação indisponível" : "Cotação diária"}
                </span>
                {tickerItems.map((item, index) => (
                  <React.Fragment key={`${copy}-${item}`}>
                    <span className={index === 0 ? "text-[#e7ca75]" : "text-stone-300"}>{item}</span>
                    <span className="h-1 w-1 rounded-full bg-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.85)]" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="animated-gold-surface fixed inset-0 z-40 overflow-y-auto pt-32 xl:hidden">
          <div className="mx-5 flex flex-col rounded-2xl border border-[#d4af37]/20 bg-white/[0.03] p-6">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={toggleMenu}
                className="flex min-h-14 items-center justify-between border-b border-white/10 py-3 font-display text-xl font-normal text-stone-100"
              >
                {link.label}<span aria-hidden="true">{link.external ? "↗" : "→"}</span>
              </a>
            ))}
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={toggleMenu}
              className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3 text-center font-medium text-[#211b0d]"
            >
              Avaliações Google <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
