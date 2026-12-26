import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { mergeClasses } from "@/lib/utilities";

export interface TextInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id"
> {
  /** Optional DOM id; an accessible id is generated when omitted. */
  id?: string;
  /** Visible field label. */
  label: string;
  /** Visually hides the label while keeping it for screen readers. */
  srOnlyLabel?: boolean;
  /** Optional leading icon rendered inside the start of the input. */
  leadingIcon?: ReactNode;
  /** Renders input value in monospace with tabular numerals (e.g. card/routing numbers). */
  monospace?: boolean;
  /** Optional helper text displayed below the input. */
  hint?: string;
  /** Optional validation error message linked via `aria-describedby`. */
  error?: string;
  /** Optional extra classes for the outer wrapper. */
  className?: string;
  /** Optional extra classes for the input element. */
  inputClassName?: string;
}

export function TextInput({
  id,
  label,
  srOnlyLabel = false,
  leadingIcon,
  monospace = false,
  hint,
  error,
  type = "text",
  className,
  inputClassName,
  ...props
}: TextInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  const describedBy =
    [hint ? hintId : undefined, error ? errorId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={mergeClasses("flex flex-col gap-xs", className)}>
      <label
        htmlFor={inputId}
        className={mergeClasses(
          "font-label text-label-md text-on-surface",
          srOnlyLabel ? "sr-only" : undefined,
        )}
      >
        {label}
      </label>

      <div className="relative flex items-center">
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="absolute inset-s-md flex items-center text-on-surface-variant pointer-events-none"
          >
            {leadingIcon}
          </span>
        )}

        <input
          id={inputId}
          type={type}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          autoComplete="off"
          className={mergeClasses(
            "w-full min-h-11 rounded-xs border bg-surface py-sm pe-md text-on-surface transition-colors duration-button-press ease-button-press motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-50 disabled:cursor-not-allowed",
            leadingIcon ? "ps-2xl" : "ps-md",
            monospace
              ? "font-mono text-mono-md tabular-nums"
              : "font-body text-body-md",
            error ? "border-negative" : "border-outline-variant",
            inputClassName,
          )}
          {...props}
        />
      </div>

      {hint && !error && (
        <p
          id={hintId}
          className="font-body text-body-md text-on-surface-variant"
        >
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="font-body text-body-md text-negative"
        >
          {error}
        </p>
      )}
    </div>
  );
}
