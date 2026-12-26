import { Button, TrustSignal } from "@/components/button";
import { Card } from "@/components/card";

interface Props {
  onContinue: VoidFunction;
}

const OrderSummary = ({ onContinue }: Props) => {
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
        <Button onClick={onContinue}>Pay 55.00 USD</Button>
        <TrustSignal>Encrypted checkout powered by the platform</TrustSignal>
      </div>
    </Card>
  );
};

export default OrderSummary;
