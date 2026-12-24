import type { Route } from "./+types/home";
import { DEFAULT_BRAND_ID, getBrandById } from "@/brands/registry";
import type { BrandConfig } from "@/brands/types";
import {
  PaymentMethodRadio,
  PaymentMethodRadioGroup,
} from "@/components/payment-method-radio";
import { House, Wallet2 } from "lucide-react";

export function meta({ matches }: Route.MetaArgs) {
  const rootMatch = matches.find((m) => m.id === "root");
  const brand =
    (rootMatch?.loaderData as { brand?: BrandConfig } | undefined)?.brand ??
    getBrandById(DEFAULT_BRAND_ID);

  const title = brand.ui.showBrandTitleInDocument ? `${brand.name}` : "QorePay";

  return [{ title }, { name: "description", content: brand.tagline }];
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-on-surface">
      <div className="max-w-125 w-full mx-auto">
        <PaymentMethodRadioGroup
          label="Select Payment Method"
          defaultValue="ACH"
        >
          <PaymentMethodRadio
            icon={<House />}
            value="ACH"
            title="ACH"
            badge="Top"
            description="4.85 USD fee · Instant
confirmation"
          />

          <PaymentMethodRadio
            icon={<Wallet2 />}
            value="CARD"
            title="Credit or Debit Card"
            description="4.85 USD fee · Instant
confirmation"
          />
        </PaymentMethodRadioGroup>
      </div>
    </div>
  );
}
