"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { LOCALITIES, detectLocalityFromBrowser } from "@/lib/catalogue";
import type { LocalityCode, RetailCurrency } from "@/types/catalogue";

export type BuyerMode = "b2c" | "b2b";

interface LocaleAndModeContextValue {
  mode: BuyerMode;
  setMode: (mode: BuyerMode) => void;
  locality: LocalityCode;
  currency: RetailCurrency;
  setLocality: (locality: LocalityCode) => void;
  isAutoDetected: boolean;
}

const LocaleAndModeContext = createContext<LocaleAndModeContextValue | null>(null);

interface LocaleAndModeProviderProps {
  children: ReactNode;
  defaultMode?: BuyerMode;
}

export function LocaleAndModeProvider({
  children,
  defaultMode = "b2c",
}: LocaleAndModeProviderProps) {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");

  const [mode, setModeState] = useState<BuyerMode>(
    modeParam === "b2b" || modeParam === "b2c" ? modeParam : defaultMode,
  );
  const [locality, setLocalityState] = useState<LocalityCode>("US");
  const [isAutoDetected, setIsAutoDetected] = useState(true);

  useEffect(() => {
    // Sync buyer mode from URL param or saved preference
    if (modeParam === "b2b" || modeParam === "b2c") {
      setModeState(modeParam);
    } else {
      try {
        const savedMode = window.localStorage.getItem("pc_buyer_mode");
        if (savedMode === "b2b" || savedMode === "b2c") {
          setModeState(savedMode);
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
    }

    // Resolve saved locality or auto-detect via browser timezone/locale
    try {
      const savedLocality = window.localStorage.getItem("pc_locality");
      if (savedLocality === "US" || savedLocality === "AU" || savedLocality === "UAE") {
        setLocalityState(savedLocality);
        setIsAutoDetected(false);
        return;
      }
    } catch {
      // Fall back to detection
    }

    setLocalityState(detectLocalityFromBrowser());
    setIsAutoDetected(true);
  }, [modeParam]);

  function setMode(nextMode: BuyerMode) {
    setModeState(nextMode);
    try {
      window.localStorage.setItem("pc_buyer_mode", nextMode);
    } catch {
      // Ignore storage errors
    }
  }

  function setLocality(nextLocality: LocalityCode) {
    setLocalityState(nextLocality);
    setIsAutoDetected(false);
    try {
      window.localStorage.setItem("pc_locality", nextLocality);
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <LocaleAndModeContext.Provider
      value={{
        mode,
        setMode,
        locality,
        currency: LOCALITIES[locality].currency,
        setLocality,
        isAutoDetected,
      }}
    >
      {children}
    </LocaleAndModeContext.Provider>
  );
}

export function useLocaleAndMode() {
  const ctx = useContext(LocaleAndModeContext);
  if (!ctx) {
    throw new Error("useLocaleAndMode must be used inside LocaleAndModeProvider");
  }
  return ctx;
}
