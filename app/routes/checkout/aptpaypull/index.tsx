import type { Route } from "../+types";
import { ArrowRight, House, Wallet2 } from "lucide-react";

import { Header, type StepStatus } from "@/components/header";
import {
  PaymentMethodRadio,
  PaymentMethodRadioGroup,
} from "@/components/payment-method-radio";
import { Button, TrustSignal } from "@/components/button";
import { useState } from "react";
import CardForm from "./CardForm";
import { Card } from "@/components/card";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Checkout Page" },
    { name: "description", content: "The best checkout page" },
  ];
}

type View = "payment" | "method" | "summary" | "confirmation";

export default function ApyPayPull() {
  const [view, setView] = useState<View>("summary");
  const [steps, setSteps] = useState<View[]>([]);

  const determineStatus = (v: View): StepStatus => {
    if (steps.includes(v)) return "complete";

    if (view === v) return "active";

    return "pending";
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-on-surface">
      <Header
        onBack={() => setView("method")}
        onClose={() => {}}
        steps={[
          { id: "method", status: determineStatus("method"), label: "Method" },
          {
            id: "payment",
            status: determineStatus("payment"),
            label: "Payment Info",
          },
          {
            id: "summary",
            status: determineStatus("summary"),
            label: "Summary",
          },
          {
            id: "confirmation",
            status: determineStatus("confirmation"),
            label: "Confirmation",
          },
        ]}
      />

      <div className="max-w-130 w-full mx-auto p-md">
        <div className="space-y-2 mb-8">
          <h1 className="text-display-lg-mobile">Complete your payment</h1>
          <p className="text-body-lg text-on-surface-variant">
            Wallet Deposit · 50.00 USD · Order #CHK-40918
          </p>
        </div>

        {view === "method" && (
          <div className="space-y-4 flex-1">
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

            <Button
              trailingIcon={<ArrowRight />}
              onClick={() => {
                setView("payment");
                setSteps((prev) => [...prev, "method"]);
              }}
            >
              Continue
            </Button>
          </div>
        )}

        {view === "payment" && <CardForm />}

        {view === "summary" && <OrderSummary />}
      </div>
    </div>
  );
}

const OrderSummary = () => {
  return (
    <Card className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-title-lg font-semibold text-on-surface">
          Order Summary
        </h2>

        <p className="text-body-md text-on-surface-variant">
          Wallet Deposit · 50.00 USD · Order #CHK-40918
        </p>
      </div>

      <div className="space-y-md">
        <div className="flex items-baseline justify-between">
          <p className="text-on-surface-variant text-body-md">Wallet Deposit</p>
          <p className="text-on-surface text-body-md font-semibold">
            50.00 USD
          </p>
        </div>
        <div className="flex items-baseline justify-between">
          <p className="text-on-surface-variant text-body-md">
            Selected method
          </p>
          <p className="text-on-surface text-body-md font-semibold">
            Credit or debit card
          </p>
        </div>
        <div className="flex items-baseline justify-between">
          <p className="text-on-surface-variant text-body-md">Payment fee</p>
          <p className="text-on-surface text-body-md font-semibold">5.00 USD</p>
        </div>
        <hr className="border-outline-variant" />
        <div className="flex items-baseline justify-between">
          <p className="text-on-surface-variant text-body-lg font-semibold">
            Total
          </p>
          <p className="text-on-surface text-headline-md font-extrabold">
            55.00 USD
          </p>
        </div>
        <Button>Pay 55.00 USD</Button>
        <TrustSignal>Encrypted checkout powered by the platform</TrustSignal>
      </div>
    </Card>
  );
};
