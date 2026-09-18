import { useEffect, useState } from "react";

const TROY_OUNCE_IN_GRAMS = 31.1034768;

type MetalPriceResponse = {
  success: boolean;
  timestamp?: number;
  rates?: Record<string, number>;
};

export type GoldRate = {
  value: number;
  updatedAt: Date;
  metalsUsd: {
    gold?: number;
    silver?: number;
    platinum?: number;
    palladium?: number;
  };
};

const getUsdMetalRate = (rates: Record<string, number> | undefined, symbol: string) => {
  const directRate = rates?.[`USD${symbol}`];
  const inverseRate = rates?.[symbol];
  return directRate ?? (inverseRate ? 1 / inverseRate : undefined);
};

const getGoldRate = (data: MetalPriceResponse): GoldRate | null => {
  const ounceInUsd = getUsdMetalRate(data.rates, "XAU");
  const brlPerUsd = data.rates?.BRL;

  if (!data.success || !ounceInUsd || !brlPerUsd) return null;

  return {
    value: (ounceInUsd * brlPerUsd) / TROY_OUNCE_IN_GRAMS,
    updatedAt: new Date((data.timestamp ?? Math.floor(Date.now() / 1000)) * 1000),
    metalsUsd: {
      gold: ounceInUsd,
      silver: getUsdMetalRate(data.rates, "XAG"),
      platinum: getUsdMetalRate(data.rates, "XPT"),
      palladium: getUsdMetalRate(data.rates, "XPD"),
    },
  };
};

export const useGoldRate = () => {
  const [rate, setRate] = useState<GoldRate | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadRate = async () => {
      try {
        const response = await fetch("/api/gold-rate", { headers: { Accept: "application/json" } });
        if (!response.ok) return;

        const nextRate = getGoldRate(await response.json());
        if (mounted && nextRate) setRate(nextRate);
      } catch {
        // The visual stays available even if the live rate cannot be loaded.
      }
    };

    loadRate();
    const interval = window.setInterval(loadRate, 10 * 60 * 1000);

    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  return rate;
};

export const formatGoldPrice = (value: number) => new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
}).format(value);

export const formatGoldUpdate = (updatedAt: Date) => new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
}).format(updatedAt);
