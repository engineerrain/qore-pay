import { Circle, CircleCheck } from "lucide-react";
import {
  createContext,
  useContext,
  useId,
  useState,
  type ReactNode,
} from "react";

export interface PaymentMethodRadioProps {
  /** Optional DOM id for the underlying radio input. */
  id?: string;
  /** Form field name shared across radios in the group (defaults to group `name`). */
  name?: string;
  /** Submitted value when this option is selected. */
  value: string;
  /** Primary label for the payment method. */
  title: string;
  /** Supporting fee or settlement details. */
  description?: string;
  /** Optional status pill (e.g. "Lowest fee"). */
  badge?: string;
  /** Leading icon rendered inside the circular icon container. */
  icon?: ReactNode;
  /** Controlled selected state (overrides group context when provided). */
  checked?: boolean;
  /** Uncontrolled initial selected state when used standalone. */
  defaultChecked?: boolean;
  /** Disables interaction and dims the card. */
  disabled?: boolean;
  /** Called with `value` when selected. */
  onChange?: (value: string) => void;
  /** Optional extra classes for the card label container. */
  className?: string;
}

export interface PaymentMethodRadioGroupProps {
  /** Accessible group label rendered as a legend. */
  label?: string;
  /** Visually hides the legend while keeping it for screen readers. */
  srOnlyLabel?: boolean;
  /** Optional shared form field name for child radios. */
  name?: string;
  /** Controlled selected value. */
  value?: string;
  /** Uncontrolled initial selected value. */
  defaultValue?: string;
  /** Called when the selected value changes. */
  onValueChange?: (value: string) => void;
  /** Optional validation error message linked to the group. */
  error?: string;
  /** Radio options rendered inside the group container. */
  children: ReactNode;
  /** Optional extra classes for the group container. */
  className?: string;
}

interface PaymentMethodRadioGroupContextValue {
  name?: string;
  selectedValue?: string;
  onSelect: (value: string) => void;
}

const PaymentMethodRadioGroupContext =
  createContext<PaymentMethodRadioGroupContextValue | null>(null);

const CARD_BASE_CLASSES =
  "cursor-pointer bg-surface text-on-surface rounded-md p-md flex items-center justify-between gap-md text-start transition-colors duration-button-press ease-button-press motion-reduce:transition-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary has-disabled:cursor-not-allowed has-disabled:opacity-50";

const CARD_SELECTED_CLASSES = "border-2 border-on-surface";

const CARD_UNSELECTED_CLASSES =
  "border border-outline-variant hover:bg-surface-container";

const ICON_BASE_CLASSES =
  "inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0";

const ICON_SELECTED_CLASSES = "bg-primary-container text-on-primary-container";

const ICON_UNSELECTED_CLASSES = "bg-surface-container text-on-surface";

export function PaymentMethodRadioGroup({
  label,
  srOnlyLabel = false,
  name,
  value,
  defaultValue,
  onValueChange,
  error,
  children,
  className,
}: PaymentMethodRadioGroupProps) {
  const errorId = useId();
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const selectedValue = value !== undefined ? value : uncontrolledValue;

  function handleSelect(nextValue: string) {
    if (value === undefined) {
      setUncontrolledValue(nextValue);
    }
    onValueChange?.(nextValue);
  }

  return (
    <PaymentMethodRadioGroupContext.Provider
      value={{ name, selectedValue, onSelect: handleSelect }}
    >
      <fieldset
        className={mergeClasses(
          "rounded-md bg-surface-canvas p-md flex flex-col gap-sm border-0 min-w-0",
          className,
        )}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      >
        {label && (
          <legend
            className={
              srOnlyLabel
                ? "sr-only"
                : "font-label text-label-md text-on-surface pb-xs"
            }
          >
            {label}
          </legend>
        )}

        {children}

        {error && (
          <p
            id={errorId}
            role="alert"
            className="font-body text-body-md text-negative pt-xs"
          >
            {error}
          </p>
        )}
      </fieldset>
    </PaymentMethodRadioGroupContext.Provider>
  );
}

export function PaymentMethodRadio({
  id,
  name,
  value,
  title,
  description,
  badge,
  icon,
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  className,
}: PaymentMethodRadioProps) {
  const generatedId = useId();
  const group = useContext(PaymentMethodRadioGroupContext);
  const [standaloneChecked, setStandaloneChecked] = useState(
    Boolean(defaultChecked),
  );

  const inputId = id ?? generatedId;
  const inputName = name ?? group?.name;
  const descriptionId = description ? `${inputId}-description` : undefined;

  const isSelected =
    checked !== undefined
      ? checked
      : group
        ? group.selectedValue === value
        : standaloneChecked;

  function handleChange() {
    if (group) {
      group.onSelect(value);
    } else if (checked === undefined) {
      setStandaloneChecked(true);
    }
    onChange?.(value);
  }

  return (
    <label
      htmlFor={inputId}
      className={mergeClasses(
        CARD_BASE_CLASSES,
        isSelected ? CARD_SELECTED_CLASSES : CARD_UNSELECTED_CLASSES,
        className,
      )}
    >
      <input
        id={inputId}
        type="radio"
        name={inputName}
        value={value}
        checked={isSelected}
        disabled={disabled}
        aria-describedby={descriptionId}
        onChange={handleChange}
        className="sr-only"
      />

      <div className="flex items-center gap-md min-w-0">
        {icon && (
          <span
            aria-hidden="true"
            className={mergeClasses(
              ICON_BASE_CLASSES,
              isSelected ? ICON_SELECTED_CLASSES : ICON_UNSELECTED_CLASSES,
            )}
          >
            {icon}
          </span>
        )}

        <div className="flex flex-col gap-xs min-w-0">
          <div className="flex flex-wrap items-center gap-xs">
            <span className="font-title text-title-md text-on-surface">
              {title}
            </span>
            {badge && (
              <span className="inline-flex items-center justify-center rounded-full bg-positive-container text-on-positive-container px-sm py-xs font-label text-label-sm shrink-0">
                {badge}
              </span>
            )}
          </div>

          {description && (
            <span
              id={descriptionId}
              className="font-body text-body-md text-on-surface-variant tabular-nums"
            >
              {description}
            </span>
          )}
        </div>
      </div>

      {isSelected ? (
        <CircleCheck
          className="w-6 h-6 text-on-secondary fill-secondary shrink-0"
          aria-hidden="true"
        />
      ) : (
        <Circle
          className="w-6 h-6 text-outline-variant shrink-0"
          aria-hidden="true"
        />
      )}
    </label>
  );
}

function mergeClasses(...classes: Array<string | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
