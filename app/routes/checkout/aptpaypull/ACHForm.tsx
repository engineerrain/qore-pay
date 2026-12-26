import { Card } from "@/components/card";
import { Checkbox, SegmentedToggle, TextInput } from "@/components/input";

interface Props {
  onContinue: VoidFunction;
}

const ACHForm = ({ onContinue }: Props) => {
  return (
    <Card className="w-full space-y-md">
      <h2 className="font-semibold text-title-lg text-on-surface">
        Bank account details (ACH)
      </h2>

      <div className="grid grid-cols-2 gap-md">
        <TextInput label="First name" className="flex-1" />
        <TextInput label="Last name" className="flex-1" />
        <TextInput label="Routing number" className="flex-1" />
        <TextInput label="Account number" className="flex-1" />
      </div>

      <div>
        <SegmentedToggle
          label="Account type"
          options={[
            { label: "Checking", value: "Checking" },
            { value: "saving", label: "Saving" },
          ]}
        />
      </div>

      <Checkbox
        label="I authorize this platform to debit this bank account via ACH for this one-
time payment."
      />
    </Card>
  );
};

export default ACHForm;
