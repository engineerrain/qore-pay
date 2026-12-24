import { createContext, useContext, useMemo } from "react";
import { PAYMENT_METHODS } from "./registry";
import type {
  BrandConfig,
  PaymentMethodId,
  PaymentMethodMeta,
} from "./types";

const BrandContext = createContext<BrandConfig | null>(null);

export function BrandProvider({
  brand,
  children,
}: {
  brand: BrandConfig;
  children: React.ReactNode;
}) {
  return (
    <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>
  );
}

export function useBrand(): BrandConfig {
  const brand = useContext(BrandContext);
  if (!brand) {
    throw new Error("useBrand must be used within a BrandProvider");
  }
  return brand;
}

export function useEnabledPaymentMethods(): PaymentMethodMeta[] {
  const brand = useBrand();
  return useMemo(
    () => brand.enabledPaymentMethods.map((id) => PAYMENT_METHODS[id]),
    [brand.enabledPaymentMethods]
  );
}

export function useIsPaymentMethodEnabled(methodId: PaymentMethodId): boolean {
  const brand = useBrand();
  return brand.enabledPaymentMethods.includes(methodId);
}
