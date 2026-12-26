import type { HTMLAttributes, IframeHTMLAttributes, ReactNode } from "react";
import { AppWindow, Lock } from "lucide-react";
import { mergeClasses } from "@/lib/utilities";

export interface IframeHostProps extends HTMLAttributes<HTMLDivElement> {
  /** Header title describing the embedded frame; defaults to "External payment frame". */
  title?: string;
  /** Header right badge label; defaults to "Iframe". */
  badgeLabel?: string;
  /** Optional custom leading icon in the chrome header; defaults to a lock icon. */
  headerIcon?: ReactNode;
  /** Optional URL to load inside a sandboxed iframe. */
  src?: string;
  /** Accessible title for the iframe element; defaults to `title`. */
  iframeTitle?: string;
  /** Sandbox permissions for the iframe element. */
  sandbox?: IframeHTMLAttributes<HTMLIFrameElement>["sandbox"];
  /** Optional extra classes for the iframe element. */
  iframeClassName?: string;
  /** Placeholder message shown when neither `src` nor `children` is provided. */
  placeholder?: string;
  /** Optional custom content rendered inside the frame body instead of `src` or placeholder. */
  children?: ReactNode;
  /** Optional extra classes for the outer container. */
  className?: string;
}

export function IframeHost({
  title = "External payment frame",
  badgeLabel = "Iframe",
  headerIcon = (
    <Lock className="w-4 h-4 text-positive shrink-0" aria-hidden="true" />
  ),
  src,
  iframeTitle,
  sandbox = "allow-scripts allow-forms allow-same-origin",
  iframeClassName,
  placeholder = "Provider checkout loads here",
  children,
  className,
  ...props
}: IframeHostProps) {
  return (
    <div
      className={mergeClasses(
        "rounded-lg border border-outline-variant overflow-hidden flex flex-col",
        className,
      )}
      {...props}
    >
      <div className="bg-surface-container px-md py-sm border-b border-outline-variant flex items-center justify-between gap-sm">
        <div className="flex items-center gap-xs min-w-0">
          {headerIcon}
          <span className="font-mono text-mono-md text-on-surface-variant truncate">
            {title}
          </span>
        </div>
        {badgeLabel && (
          <span className="inline-flex items-center justify-center rounded-full bg-surface border border-outline-variant text-on-surface-variant px-sm py-xs font-label text-label-sm shrink-0">
            {badgeLabel}
          </span>
        )}
      </div>

      {children ? (
        children
      ) : src ? (
        <iframe
          src={src}
          title={iframeTitle ?? title}
          sandbox={sandbox}
          className={mergeClasses(
            "w-full min-h-80 border-0 bg-surface",
            iframeClassName,
          )}
        />
      ) : (
        <div className="p-lg bg-surface-container flex flex-col items-center justify-center text-center gap-xs">
          <AppWindow
            className="w-5 h-5 text-on-surface-variant"
            aria-hidden="true"
          />
          <span className="font-label text-label-md text-on-surface">
            {placeholder}
          </span>
        </div>
      )}
    </div>
  );
}
