import { useId, useState } from "react";
import { mergeClasses } from "@/lib/utilities";

export interface SegmentedToggleOption {
  /** Submitted/selected value for this option. */
  value: string;
  /** Visible button label. */
  label: string;
  /** Disables selection of this option. */
  disabled?: boolean;
}

export interface SegmentedToggleProps {
  /** Visible label for the toggle group. */
  label: string;
  /** Visually hides the label while keeping it for screen readers. */
  srOnlyLabel?: boolean;
  /** Selectable options rendered as equal-width pills. */
  options: SegmentedToggleOption[];
  /** Controlled selected value. */
  value?: string;
  /** Uncontrolled initial selected value. */
  defaultValue?: string;
  /** Called when the selected option changes. */
  onValueChange?: (value: string) => void;
  /** Optional validation error message linked to the group. */
  error?: string;
  /** Optional extra classes for the outer wrapper. */
  className?: string;
}

export function SegmentedToggle({
  label,
  srOnlyLabel = false,
  options,
  value,
  defaultValue,
  onValueChange,
  error,
  className,
}: SegmentedToggleProps) {
  const labelId = useId();
  const errorId = useId();
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? options[0]?.value,
  );
  const selectedValue = value !== undefined ? value : uncontrolledValue;

  const handleSelect = (nextValue: string) => {
    if (value === undefined) {
      setUncontrolledValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  return (
    <div className={mergeClasses("flex flex-col gap-xs", className)}>
      <span
        id={labelId}
        className={mergeClasses(
          "font-label text-label-md text-on-surface",
          srOnlyLabel ? "sr-only" : undefined,
        )}
      >
        {label}
      </span>

      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="grid grid-cols-2 gap-sm"
      >
        {options.map((option) => {
          const isSelected = selectedValue === option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={option.disabled}
              onClick={() => handleSelect(option.value)}
              className={mergeClasses(
                "min-h-11 rounded-full py-sm px-md font-label text-label-md cursor-pointer transition-colors duration-button-press ease-button-press motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-50",
                isSelected
                  ? "border-2 border-on-surface bg-primary-container text-on-primary-container"
                  : "border border-outline-variant bg-surface text-on-surface hover:bg-surface-container",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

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
