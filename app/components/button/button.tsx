import type { ButtonHTMLAttributes, ReactNode } from "react";
import { mergeClasses } from "@/lib/utilities";

export type ButtonVariant = "primary" | "secondary" | "outline";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the button. */
  variant?: ButtonVariant;
  /** Stretches the button to fill its container width. */
  fullWidth?: boolean;
  /** Optional icon rendered before the label. */
  leadingIcon?: ReactNode;
  /** Optional icon rendered after the label. */
  trailingIcon?: ReactNode;
  /** Aligns numeric figures vertically (useful for currency amounts). */
  tabularNums?: boolean;
  /** Button label content. */
  children: ReactNode;
}

const BASE_CLASSES =
  "inline-flex items-center justify-center rounded-full px-lg py-md min-h-12 font-label cursor-pointer transition-colors duration-button-press ease-button-press motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-50 disabled:cursor-not-allowed";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "gap-sm bg-primary text-on-primary text-label-lg hover:bg-primary-hover disabled:hover:bg-primary",
  secondary:
    "gap-sm bg-surface-container text-on-surface text-label-lg hover:bg-surface-container-high disabled:hover:bg-surface-container",
  outline:
    "gap-xs bg-surface border border-outline-variant text-on-surface text-label-md hover:bg-surface-container disabled:hover:bg-surface",
};

export function Button({
  variant = "primary",
  fullWidth = true,
  leadingIcon,
  trailingIcon,
  tabularNums = false,
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={mergeClasses(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        fullWidth ? "w-full" : undefined,
        tabularNums ? "tabular-nums" : undefined,
        className,
      )}
      {...props}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
}
