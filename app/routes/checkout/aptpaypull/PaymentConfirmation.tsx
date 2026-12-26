import { Mail } from "lucide-react";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { OutcomeBadge } from "@/components/outcome-badge";

const DETAILS = [
  { label: "Merchant", value: "Forma Design Lab", mono: false },
  { label: "Plan", value: "Pro Annual Plan", mono: false },
  { label: "Order ID", value: "#CHK-40918", mono: true },
  { label: "Payment method", value: "ACH · •••• 4821", mono: false },
  { label: "Date", value: "Dec 24, 2026", mono: false },
];

export default function PaymentConfirmation() {
  return (
    <div className="space-y-lg">
      <div className="flex flex-col items-center text-center gap-xs">
        <OutcomeBadge status="success" label="" className="mb-sm" />
        <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
          Payment successful
        </h2>
        <p className="text-body-md text-on-surface-variant">
          Your payment is confirmed.
        </p>
      </div>

      <Card className="space-y-lg">
        <div className="flex items-baseline justify-between gap-md">
          <p className="text-body-md text-on-surface-variant">Amount paid</p>
          <p className="text-headline-md font-extrabold text-on-surface tabular-nums">
            250.45 USD
          </p>
        </div>

        <hr className="border-outline-variant" />

        <dl className="space-y-md">
          {DETAILS.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-md"
            >
              <dt className="text-body-md text-on-surface-variant">
                {item.label}
              </dt>
              <dd
                className={
                  item.mono
                    ? "font-mono text-mono-md text-on-surface text-end"
                    : "text-body-md font-semibold text-on-surface text-end"
                }
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="rounded-md bg-surface-container p-md flex items-center gap-sm">
          <Mail
            className="w-4 h-4 text-on-primary-container shrink-0"
            aria-hidden="true"
          />
          <p className="text-body-md text-on-surface-variant truncate">
            Receipt sent to maya.lin@formadesign.co
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-sm">
          <Button variant="primary" className="sm:flex-1">
            Return to merchant
          </Button>
          <Button
            variant="secondary"
            fullWidth={false}
            className="w-full sm:w-auto shrink-0"
          >
            View receipt
          </Button>
        </div>
      </Card>
    </div>
  );
}
