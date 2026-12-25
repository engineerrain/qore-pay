import type { HTMLAttributes, ReactNode } from "react";
import { mergeClasses } from "@/lib/utilities";

export type CardElement = "section" | "article" | "div";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Semantic container element for the card surface. */
  as?: CardElement;
  /** Card contents. */
  children: ReactNode;
  /** Optional extra classes for the card container. */
  className?: string;
}

export function Card({
  as: Component = "section",
  children,
  className,
  ...props
}: CardProps) {
  return (
    <Component
      className={mergeClasses(
        "bg-surface text-on-surface rounded-lg p-lg flex flex-col",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
