import type { HTMLAttributes, ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import { mergeClasses } from "@/lib/utilities";

export interface VerifiedUrlPillProps extends HTMLAttributes<HTMLDivElement> {
  /** External URL to display in monospace text. */
  url: string;
  /** Optional status pill label; defaults to "Verified". */
  badgeLabel?: string;
  /** Optional custom leading icon; defaults to a verified shield icon. */
  icon?: ReactNode;
  /** Optional extra classes for the pill container. */
  className?: string;
}

export function VerifiedUrlPill({
  url,
  badgeLabel = "Verified",
  icon = (
    <ShieldCheck className="w-4 h-4 text-positive shrink-0" aria-hidden="true" />
  ),
  className,
  ...props
}: VerifiedUrlPillProps) {
  return (
    <div
      className={mergeClasses(
        "rounded-md bg-surface-container p-md flex items-center justify-between gap-sm",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-xs min-w-0">
        {icon}
        <span className="font-mono text-mono-md text-on-surface truncate">
          {url}
        </span>
      </div>
      {badgeLabel && (
        <span className="inline-flex items-center justify-center rounded-full bg-positive-container text-on-positive-container px-sm py-xs font-label text-label-sm shrink-0">
          {badgeLabel}
        </span>
      )}
    </div>
  );
}
