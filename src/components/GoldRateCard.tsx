import React from "react";
import { formatGoldPrice, formatGoldUpdate, useGoldRate } from "@/hooks/useGoldRate";

const GoldRateCard = () => {
  const { rate } = useGoldRate();

  if (!rate) return null;

  const price = formatGoldPrice(rate.value);
  const updatedAt = formatGoldUpdate(rate.updatedAt);

  return (
    <div className="mb-8 inline-flex items-center gap-4 rounded-xl border border-[#d4af37]/30 bg-black/25 px-4 py-3 text-left backdrop-blur-sm">
      <span className="h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.9)]" />
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#dfc77c]">Ouro no mercado</p>
        <p className="mt-0.5 font-display text-2xl font-semibold text-white">{price} <span className="font-sans text-sm font-medium text-stone-300">/ g</span></p>
      </div>
      <p className="border-l border-white/15 pl-4 text-xs leading-relaxed text-stone-400">
        XAU<br />Atualizado às {updatedAt}
      </p>
    </div>
  );
};

export default GoldRateCard;
