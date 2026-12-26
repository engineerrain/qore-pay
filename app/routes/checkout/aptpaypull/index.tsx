import type { Route } from "../+types";
import { useState } from "react";

import { Header, type StepStatus } from "@/components/header";
import CardForm from "./CardForm";
import PaymentConfirmation from "./PaymentConfirmation";
import OrderSummary from "./OrderSummary";
import PaymentMethods from "./PaymentMethods";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Checkout Page" },
    { name: "description", content: "The best checkout page" },
  ];
}

const viewMap: Record<View, View> = {
  method: "method",
  payment: "method",
  summary: "payment",
  confirmation: "summary",
};

type View = "payment" | "method" | "summary" | "confirmation";

export default function ApyPayPull() {
  const [view, setView] = useState<View>("method");
  const [steps, setSteps] = useState<View[]>([]);

  const determineStatus = (v: View): StepStatus => {
    if (steps.includes(v)) return "complete";

    if (view === v) return "active";

    return "pending";
  };

  const onGoBack = () => {
    setView(viewMap[view]);
    setSteps((prev) => {
      const newSteps = [...prev];
      newSteps.pop();

      return newSteps;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-on-surface">
      <Header
        onBack={onGoBack}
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
        {view === "method" && (
          <PaymentMethods
            onContinue={() => {
              setSteps((prev) => [...prev, "method"]);
              setView("payment");
            }}
          />
        )}

        {view === "payment" && (
          <CardForm
            onContinue={() => {
              setSteps((prev) => [...prev, "payment"]);
              setView("summary");
            }}
          />
        )}

        {view === "summary" && (
          <OrderSummary
            onContinue={() => {
              setSteps((prev) => [...prev, "summary"]);
              setView("confirmation");
            }}
          />
        )}

        {view === "confirmation" && <PaymentConfirmation />}
      </div>
    </div>
  );
}
