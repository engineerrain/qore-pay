import { Check } from "lucide-react";
import { mergeClasses } from "@/lib/utilities";

export type StepStatus = "pending" | "active" | "complete" | "issue";

export interface HeaderStep {
  /** Unique identifier for the step. */
  id: string;
  /** Human-readable step label shown in the desktop stepper. */
  label: string;
  /** Visual and semantic state of the step. */
  status: StepStatus;
}

export interface StepperProps {
  /** Ordered list of steps in the task flow. */
  steps: HeaderStep[];
  /** Accessible label for the progress navigation landmark. */
  ariaLabel?: string;
  /** Optional extra classes for the nav container. */
  className?: string;
}

const CIRCLE_BASE_CLASSES =
  "inline-flex items-center justify-center w-6 h-6 rounded-full font-label text-label-sm shrink-0";

const CIRCLE_STATUS_CLASSES: Record<StepStatus, string> = {
  active: "bg-secondary text-on-secondary tabular-nums",
  pending:
    "bg-surface border border-outline-variant text-on-surface-variant tabular-nums",
  complete: "bg-positive-container text-on-positive-container",
  issue: "bg-negative text-on-negative tabular-nums",
};

const LABEL_STATUS_CLASSES: Record<StepStatus, string> = {
  active: "text-on-surface",
  issue: "text-on-surface",
  complete: "text-on-surface-variant",
  pending: "text-on-surface-variant",
};

const MOBILE_PILL_STATUS_CLASSES: Record<StepStatus, string> = {
  active: "bg-secondary",
  complete: "bg-secondary",
  issue: "bg-negative",
  pending: "bg-outline-variant",
};

export function Stepper({
  steps,
  ariaLabel = "Progress",
  className,
}: StepperProps) {
  if (steps.length === 0) {
    return null;
  }

  const activeIndex = steps.findIndex(
    (step) => step.status === "active" || step.status === "issue",
  );
  const completedCount = steps.filter(
    (step) => step.status === "complete",
  ).length;
  const currentStepNumber =
    activeIndex !== -1
      ? activeIndex + 1
      : Math.min(completedCount + 1, steps.length);

  return (
    <nav aria-label={ariaLabel} className={className}>
      {/* Mobile segmented progress indicator */}
      <div
        className="flex items-center gap-xs md:hidden"
        role="img"
        aria-label={`Step ${currentStepNumber} of ${steps.length}`}
      >
        {steps.map((step) => (
          <span
            key={step.id}
            aria-hidden="true"
            className={mergeClasses(
              "h-1.5 w-10 rounded-full transition-colors duration-button-press ease-button-press motion-reduce:transition-none",
              MOBILE_PILL_STATUS_CLASSES[step.status],
            )}
          />
        ))}
      </div>

      {/* Desktop numbered stepper */}
      <ol className="hidden md:flex items-center gap-md">
        {steps.map((step, index) => {
          const nextStep = steps[index + 1];
          const isCurrent =
            step.status === "active" || step.status === "issue";

          return (
            <li
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
              className="flex items-center gap-md"
            >
              <div className="flex items-center gap-xs">
                <span
                  className={mergeClasses(
                    CIRCLE_BASE_CLASSES,
                    CIRCLE_STATUS_CLASSES[step.status],
                  )}
                >
                  {renderStepIndicator(step.status, index)}
                </span>
                <span
                  className={mergeClasses(
                    "font-label text-label-md whitespace-nowrap",
                    LABEL_STATUS_CLASSES[step.status],
                  )}
                >
                  {step.label}
                </span>
              </div>

              {nextStep && (
                <span
                  aria-hidden="true"
                  className={mergeClasses(
                    "w-8 h-px shrink-0",
                    nextStep.status === "issue"
                      ? "bg-negative"
                      : "bg-outline-variant",
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function renderStepIndicator(status: StepStatus, index: number) {
  if (status === "complete") {
    return (
      <>
        <Check className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="sr-only">Completed: </span>
      </>
    );
  }

  if (status === "issue") {
    return (
      <>
        <span aria-hidden="true">!</span>
        <span className="sr-only">Issue: </span>
      </>
    );
  }

  return index + 1;
}
