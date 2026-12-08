"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useCurrentPortfolio } from "@/lib/use-portfolio";

type PortfolioState = ReturnType<typeof useCurrentPortfolio>;

const PortfolioContext = createContext<PortfolioState | null>(null);

/** Loads the signed-in user's portfolio once and shares it across the dashboard. */
export function PortfolioProvider({ children }: { children: ReactNode }) {
  const value = useCurrentPortfolio();
  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const value = useContext(PortfolioContext);
  if (!value) throw new Error("usePortfolio must be used within PortfolioProvider");
  return value;
}
