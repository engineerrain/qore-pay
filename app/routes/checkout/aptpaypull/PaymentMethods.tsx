import { ArrowRight, House, Wallet2 } from "lucide-react";

import { Button } from "@/components/button";
import {
  PaymentMethodRadio,
  PaymentMethodRadioGroup,
} from "@/components/payment-method-radio";

interface Props {
  onContinue: VoidFunction;
}

export default function PaymentMethods({ onContinue }: Props) {
  return (
    <div>
      <div className="space-y-2 mb-8">
        <h1 className="text-display-lg-mobile">Select preffered method</h1>
        <p className="text-body-lg text-on-surface-variant">
          Wallet Deposit · 50.00 USD · Order #CHK-40918
        </p>
      </div>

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

        <Button trailingIcon={<ArrowRight />} onClick={onContinue}>
          Continue
        </Button>
      </div>
    </div>
  );
}
