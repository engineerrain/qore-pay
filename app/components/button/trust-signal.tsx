import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { mergeClasses } from "@/lib/utilities";

export interface TrustSignalProps {
  /** Trust or security message (e.g. "Encrypted checkout powered by Wise"). */
  children: ReactNode;
  /** Optional custom icon; defaults to a lock icon. */
  icon?: ReactNode;
  /** Optional extra classes for the container. */
  className?: string;
}

export function TrustSignal({
  children,
  icon = <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />,
  className,
}: TrustSignalProps) {
  return (
    <div
      className={mergeClasses(
        "flex items-center justify-center gap-xs text-on-surface-variant pt-xs",
        className,
      )}
    >
      {icon}
      <span className="font-body text-body-md">{children}</span>
    </div>
  );
}
