import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft, X } from "lucide-react";
import { mergeClasses } from "@/lib/utilities";
import { Stepper, type HeaderStep } from "./stepper";

export interface HeaderProps {
  /** Ordered task-flow steps displayed in the center stepper. */
  steps?: HeaderStep[];
  /** Click handler for the back button. */
  onBack?: () => void;
  /** Route target for the back action when rendered as a link. */
  backTo?: string;
  /** Accessible label for the back control. */
  backLabel?: string;
  /** Click handler for the close button. */
  onClose?: () => void;
  /** Route target for the close action when rendered as a link. */
  closeTo?: string;
  /** Accessible label for the close control. */
  closeLabel?: string;
  /** Accessible label for the stepper navigation landmark. */
  stepperAriaLabel?: string;
  /** Optional extra classes for the header container. */
  className?: string;
}

const ACTION_BUTTON_CLASSES =
  "inline-flex items-center justify-center w-max p-2 rounded-full bg-surface border border-outline-variant text-on-surface shrink-0 cursor-pointer hover:bg-surface-container transition-colors duration-button-press ease-button-press motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

export function Header({
  steps = [],
  onBack,
  backTo,
  backLabel = "Go back",
  onClose,
  closeTo,
  closeLabel = "Close",
  stepperAriaLabel,
  className,
}: HeaderProps) {
  return (
    <header
      className={mergeClasses(
        "w-full bg-surface-canvas px-page-mobile py-md md:px-page-desktop flex items-center justify-between gap-md h-24",
        className,
      )}
    >
      {renderHeaderAction({
        onClick: onBack,
        to: backTo,
        label: backLabel,
        icon: <ArrowLeft className="w-5 h-5" aria-hidden="true" />,
      })}

      <Stepper steps={steps} ariaLabel={stepperAriaLabel} />

      {renderHeaderAction({
        onClick: onClose,
        to: closeTo,
        label: closeLabel,
        icon: <X className="w-5 h-5" aria-hidden="true" />,
      })}
    </header>
  );
}

interface HeaderActionOptions {
  onClick?: () => void;
  to?: string;
  label: string;
  icon: ReactNode;
}

export function renderHeaderAction({
  onClick,
  to,
  label,
  icon,
}: HeaderActionOptions) {
  if (to) {
    return (
      <Link to={to} aria-label={label} className={ACTION_BUTTON_CLASSES}>
        {icon}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className={ACTION_BUTTON_CLASSES}
      >
        {icon}
      </button>
    );
  }

  return <span aria-hidden="true" className="w-10 h-10 shrink-0" />;
}
