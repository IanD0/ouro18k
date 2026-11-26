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
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadRate = async () => {
      if (mounted) setIsLoading(true);
      try {
        const response = await fetch(`/api/gold-rate?refresh=${Date.now()}`, {
          cache: "no-store",
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error(`MetalpriceAPI respondeu com status ${response.status}`);

        const nextRate = getGoldRate(await response.json());
        if (!nextRate) throw new Error("A resposta da MetalpriceAPI não trouxe uma cotação válida");

        if (mounted) {
          setRate(nextRate);
          setError(null);
        }
      } catch (requestError) {
        if (mounted) setError(requestError instanceof Error ? requestError.message : "Não foi possível carregar a cotação");
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    loadRate();
    const handleVisibility = () => {
      if (document.visibilityState === "visible") loadRate();
    };

    const interval = window.setInterval(loadRate, 60 * 60 * 1000);
    window.addEventListener("focus", loadRate);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      mounted = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", loadRate);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return { rate, isLoading, error };
};

export const formatGoldPrice = (value: number) => new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
}).format(value);

export const formatGoldUpdate = (updatedAt: Date) => new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
}).format(updatedAt);
