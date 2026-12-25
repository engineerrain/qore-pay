import { DEFAULT_BRAND_ID, getBrandById } from "@/brands/registry";
import type { BrandConfig } from "@/brands/types";
import { Header } from "@/components/header";
import {
  PaymentMethodRadio,
  PaymentMethodRadioGroup,
} from "@/components/payment-method-radio";
import { House, Wallet2 } from "lucide-react";
import type { Route } from "../+types";

export function meta({ matches }: Route.MetaArgs) {
  const rootMatch = matches.find((m) => m.id === "root");
  const brand =
    (rootMatch?.loaderData as { brand?: BrandConfig } | undefined)?.brand ??
    getBrandById(DEFAULT_BRAND_ID);

  const title = brand.ui.showBrandTitleInDocument ? `${brand.name}` : "QorePay";

  return [{ title }, { name: "description", content: brand.tagline }];
}

export default function ApyPayPull() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-on-surface">
      <Header
        backTo="Hello"
        backLabel="Wise"
        onBack={() => {}}
        steps={[
          { id: "Method", status: "active", label: "Method" },
          { id: "Payment", status: "pending", label: "Payment" },
          { id: "Confirmation", status: "pending", label: "Confirmation" },
        ]}
      />

      <div className="max-w-5xl w-full mx-auto">
        <div className="space-y-2 mb-8">
          <h1 className="text-display-lg">Complete your payment</h1>
          <p className="text-body-lg text-on-surface-variant">
            MilkyStar Wallet Deposit · Order #CHK-40918
          </p>
        </div>

        <div className="space-y-4 max-w-137.5">
          <h3 className="font-semibold text-body-lg">Choose how to pay</h3>

          <PaymentMethodRadioGroup defaultValue="ach">
            <PaymentMethodRadio
              icon={<House />}
              value="ach"
              title="ACH Bank Transfer"
              description="10% · Direct US Bank Debit"
            />

            <PaymentMethodRadio
              icon={<Wallet2 />}
              value="card"
              badge="Top"
              title="Credit or debit card"
              description="10% fee · Instant
confirmation"
            />
          </PaymentMethodRadioGroup>
        </div>
      </div>
    </div>
  );
}
