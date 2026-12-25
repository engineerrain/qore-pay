import { PaymentProvider } from "@/models/enums";
import { redirect } from "react-router";

export const loader = () => {
  const psp = "APTPAY" as PaymentProvider;
  if (psp === PaymentProvider.APTPAY || psp === PaymentProvider.APTPULL) {
    return redirect("/checkout/1");
  }
  if (psp === PaymentProvider.APPROVELY) {
    return redirect("/checkout/2");
  }
};

export default function CheckoutDispatcher() {
  const buildCheckoutRouting = () => {};

  return <div>Hello</div>;
}
