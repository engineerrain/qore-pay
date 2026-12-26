import type { HTMLAttributes, ReactNode } from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { mergeClasses } from "@/lib/utilities";

export type OutcomeStatus = "success" | "failed";

export interface OutcomeBadgeProps extends HTMLAttributes<HTMLDivElement> {
  /** Outcome state represented by the badge. */
  status: OutcomeStatus;
  /** Optional visible label; defaults to "Success" or "Failed". */
  label?: string;
  /** Optional custom icon overriding the default status icon. */
  icon?: ReactNode;
  /** Optional extra classes for the outer container. */
  className?: string;
}

const STATUS_CONFIG: Record<
  OutcomeStatus,
  {
    circleClasses: string;
    defaultLabel: string;
    defaultIcon: ReactNode;
  }
> = {
  success: {
    circleClasses: "bg-positive-container text-on-positive-container",
    defaultLabel: "Success",
    defaultIcon: <CheckCircle2 className="w-6 h-6" aria-hidden="true" />,
  },
  failed: {
    circleClasses: "bg-negative text-on-negative",
    defaultLabel: "Failed",
    defaultIcon: <CircleAlert className="w-6 h-6" aria-hidden="true" />,
  },
};

export function OutcomeBadge({
  status,
  label,
  icon,
  className,
  ...props
}: OutcomeBadgeProps) {
  const config = STATUS_CONFIG[status];
  const resolvedLabel = label ?? config.defaultLabel;

  return (
    <div
      className={mergeClasses("inline-flex items-center gap-sm", className)}
      {...props}
    >
      <span
        className={mergeClasses(
          "inline-flex items-center justify-center w-12 h-12 rounded-full shrink-0",
          config.circleClasses,
        )}
      >
        {icon ?? config.defaultIcon}
      </span>
      {resolvedLabel && (
        <span className="font-label text-label-md text-on-surface">
          {resolvedLabel}
        </span>
      )}
    </div>
  );
}
