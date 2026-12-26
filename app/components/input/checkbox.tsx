import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { mergeClasses } from "@/lib/utilities";

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "id"
> {
  /** Optional DOM id; an accessible id is generated when omitted. */
  id?: string;
  /** Label or authorization text displayed next to the checkbox. */
  label: ReactNode;
  /** Optional validation error message linked via `aria-describedby`. */
  error?: string;
  /** Optional extra classes for the outer wrapper. */
  className?: string;
}

export function Checkbox({
  id,
  label,
  error,
  className,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={mergeClasses("flex flex-col gap-xs pt-xs", className)}>
      <label
        htmlFor={inputId}
        className="flex items-center gap-sm min-h-6 cursor-pointer"
      >
        <input
          id={inputId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={mergeClasses(
            "w-4 h-4 rounded-sm border border-outline-variant accent-secondary text-secondary shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-50",
            error ? "border-negative" : undefined,
          )}
          {...props}
        />
        <span className="font-body text-body-md text-on-surface-variant">
          {label}
        </span>
      </label>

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
