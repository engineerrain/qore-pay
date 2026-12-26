import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { renderHeaderAction } from "@/components/header/header";
import { Checkbox, SegmentedToggle, TextInput } from "@/components/input";
import { ArrowLeft, Wallet } from "lucide-react";

const CardForm = () => {
  return (
    <Card className="w-full space-y-md">
      <h2 className="font-semibold text-title-lg text-on-surface">
        Card details
      </h2>

      <TextInput label="Name on card" className="flex-1" />
      <TextInput
        leadingIcon={<Wallet />}
        label="Card number"
        className="flex-1"
      />
      <div className="flex gap-md flex-wrap">
        <TextInput label="Expiry" className="flex-1" />
        <TextInput label="CVV" className="flex-1" />
      </div>

      <TextInput label="Street Address" className="flex-1" />
      <TextInput label="State" className="flex-1" />

      <div className="flex gap-md flex-wrap">
        <TextInput label="City" className="flex-1" />
        <TextInput label="ZIP Code" className="flex-1" />
      </div>

      <Button>Submit</Button>
    </Card>
  );
};

export default CardForm;
