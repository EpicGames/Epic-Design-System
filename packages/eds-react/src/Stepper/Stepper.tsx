/* eslint-disable react/no-multi-comp */

"use client";

import React from "react";
import { cx } from "classix";
import { useDirection } from "../internal/useDirection";
import { type Props } from "../internal/htmlProps";
import { UiHeavyCheckIconMD } from "../internal/HeavyCheckIcon";
import { UiHeavyExclamationIconSM } from "../internal/HeavyExclamationIcon";
import { Text } from "../Text";
import { Stack } from "../Stack";
import { VisuallyHidden } from "../base/VisuallyHidden";
import { DevConsole } from "../internal/devConsole";
import * as styles from "./Stepper.css";

const logger = new DevConsole("Stepper");

type Layout = "horizontal" | "vertical" | "radial";

export type StepperProps<L extends Layout = "horizontal"> = Omit<
  Props<
    L extends "radial" ? "div" : "ol",
    {
      /** Label for screen readers. */
      "aria-label": string;
      /** Indicate error in current step. */
      error?: boolean;
      /** Index of the currently active step (starting from zero). */
      currentStep: number;
      /** Step names. */
      steps: React.ReactNode[];
      /** Mark all steps as completed. */
      completed?: boolean;
      /** Screen reader label for a completed step. */
      completedLabel?: string;
      /** Screen reader label for a step which is in error state. */
      errorLabel?: string;
      /**
       * The component orientation (layout flow direction).
       * @default "horizontal"
       * @deprecated Use `layout` instead.
       */
      orientation?: "horizontal" | "vertical";
      /**
       * The component layout.
       * - `"horizontal"` — linear horizontal stepper (default)
       * - `"vertical"` — linear vertical stepper
       * - `"radial"` — compact circular progress stepper for mobile viewports
       * @default "horizontal"
       */
      layout?: L;
    }
  >,
  "children"
>;

// @ts-ignore - forwardRef returns non-generic type
export const Stepper: <L extends Layout = "horizontal">(
  props: StepperProps<L> &
    React.RefAttributes<L extends "radial" ? HTMLDivElement : HTMLOListElement>
) => React.ReactElement | null = React.forwardRef(function Stepper<
  L extends Layout,
>(
  {
    className,
    completed,
    completedLabel,
    errorLabel,
    currentStep,
    error,
    layout,
    orientation,
    steps,
    ...rootProps
  }: StepperProps<L>,
  ref: React.Ref<L extends "radial" ? HTMLDivElement : HTMLOListElement>
) {
  const resolvedLayout = layout ?? orientation ?? "horizontal";

  if (error && !errorLabel) {
    logger.error("Please provide `errorLabel`.");
  }

  if (resolvedLayout === "radial") {
    return (
      <RadialStepper
        {...(rootProps as React.ComponentPropsWithoutRef<"div">)}
        ref={ref as React.Ref<HTMLDivElement>}
        className={className}
        completed={completed}
        completedLabel={completedLabel}
        errorLabel={errorLabel}
        currentStep={currentStep}
        error={error}
        steps={steps}
      />
    );
  }

  return (
    <LinearStepper
      {...(rootProps as React.ComponentPropsWithoutRef<"ol">)}
      ref={ref as React.Ref<HTMLOListElement>}
      className={className}
      completed={completed}
      completedLabel={completedLabel}
      errorLabel={errorLabel}
      currentStep={currentStep}
      error={error}
      layout={resolvedLayout}
      steps={steps}
    />
  );
});

// ── Linear ─────────────────────────────────────────────────────────────

type LinearStatus = "success" | "error" | "current" | "next";

const StepIndicator: React.FC<{
  index: number;
  status: LinearStatus;
}> = ({ status, index }) => {
  const content: React.ReactNode = (() => {
    switch (status) {
      case "current":
      case "next":
        return <Text variant="uiSMBold">{index + 1}</Text>;
      case "error":
        return <UiHeavyExclamationIconSM />;
      case "success":
        return <UiHeavyCheckIconMD />;
    }
  })();
  return (
    <div aria-hidden className={styles.stepIndicator({ status })}>
      {content}
    </div>
  );
};

const LinearStepper = React.forwardRef<
  HTMLOListElement,
  {
    className?: string;
    completed?: boolean;
    completedLabel?: string;
    errorLabel?: string;
    currentStep: number;
    error?: boolean;
    layout: "horizontal" | "vertical";
    steps: React.ReactNode[];
  } & Omit<React.ComponentPropsWithoutRef<"ol">, "children">
>(function LinearStepper(
  {
    className,
    completed,
    completedLabel,
    errorLabel,
    currentStep,
    error,
    layout,
    steps,
    ...rootProps
  },
  ref
) {
  const dir = useDirection();
  const trackElement = (
    variant: "previous" | "next",
    hidden: boolean,
    start: boolean
  ) => (
    <div
      className={styles.track({
        variant,
        layout,
        dir,
        hidden,
        start,
      })}
    />
  );

  const labelElement = (label: React.ReactNode, status: LinearStatus) => (
    <div className={styles.stepLabelContainer({ layout })}>
      <Text variant="uiMD" className={styles.stepLabel({ status, layout })}>
        {label}
        {status === "success" && (
          <VisuallyHidden>. {completedLabel}</VisuallyHidden>
        )}
        {status === "error" && <VisuallyHidden>. {errorLabel}</VisuallyHidden>}
      </Text>
    </div>
  );
  const horizontalStep = (
    index: number,
    isFirstStep: boolean,
    isLastStep: boolean,
    status: LinearStatus,
    label: React.ReactNode
  ) => (
    <Stack className={styles.horizontalStep} gap={12}>
      <Stack align="center" justify="start" gap={0} direction="row">
        {trackElement(
          currentStep >= index || completed ? "previous" : "next",
          isFirstStep,
          true
        )}
        <StepIndicator status={status} index={index} />
        {trackElement(
          currentStep > index || completed ? "previous" : "next",
          isLastStep,
          false
        )}
      </Stack>
      {labelElement(label, status)}
    </Stack>
  );

  const verticalStep = (
    index: number,
    isLastStep: boolean,
    status: LinearStatus,
    label: React.ReactNode
  ) => (
    <>
      <Stack align="start" justify="start" gap={12} direction="row" noWrap>
        <StepIndicator status={status} index={index} />
        {labelElement(label, status)}
      </Stack>
      {isLastStep ? null : (
        <div className={styles.trackContainer}>
          {trackElement(
            currentStep > index || completed ? "previous" : "next",
            false,
            false
          )}
        </div>
      )}
    </>
  );

  return (
    <Stack
      {...rootProps}
      as="ol"
      direction={layout === "horizontal" ? "row" : "column"}
      className={cx(styles.root, className)}
      gap={0}
      ref={ref}
    >
      {steps.map((label, index) => {
        const isFirstStep = index === 0;
        const isCurrentStep = currentStep === index;
        const isLastStep = index === steps.length - 1;
        const status: LinearStatus =
          completed && !(isCurrentStep && error)
            ? "success"
            : isCurrentStep && !error
              ? "current"
              : currentStep > index
                ? "success"
                : error && isCurrentStep
                  ? "error"
                  : "next";
        return (
          <li
            className={styles.step({ layout })}
            key={index}
            aria-current={isCurrentStep ? "step" : false}
          >
            {layout === "horizontal"
              ? horizontalStep(index, isFirstStep, isLastStep, status, label)
              : verticalStep(index, isLastStep, status, label)}
          </li>
        );
      })}
    </Stack>
  );
});

// ── Radial ─────────────────────────────────────────────────────────────

const RadialStepper = React.forwardRef<
  HTMLDivElement,
  {
    className?: string;
    completed?: boolean;
    completedLabel?: string;
    errorLabel?: string;
    currentStep: number;
    error?: boolean;
    steps: React.ReactNode[];
  } & Omit<React.ComponentPropsWithoutRef<"div">, "children">
>(function RadialStepper(
  {
    className,
    completed,
    completedLabel,
    errorLabel,
    currentStep = 0,
    error,
    steps,
    ...rootProps
  },
  ref
) {
  const totalSteps = steps.length;
  const isError = error && !completed;
  const isCompleted = !!completed;

  // Progress calculation
  const progress = isCompleted
    ? 1
    : totalSteps > 0
      ? (currentStep + 1) / totalSteps
      : 0;

  // Measure SVG container to derive arc geometry from the CSS token size
  const svgContainerRef = React.useRef<HTMLDivElement>(null);
  const [svgSize, setSvgSize] = React.useState(0);
  React.useEffect(() => {
    const el = svgContainerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setSvgSize(entry.contentRect.width);
    });
    setSvgSize(el.clientWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const strokeWidth = 2;
  const radius = Math.max(0, svgSize / 2 - strokeWidth);
  const dashArray = 2 * Math.PI * radius;
  const dashOffset = dashArray * (1 - progress);

  const status = isError ? "error" : "default";

  // Step labels
  const currentStepLabel = steps[currentStep];
  const nextStepIndex = currentStep + 1;
  const nextStepLabel =
    !isCompleted && nextStepIndex < totalSteps
      ? steps[nextStepIndex]
      : undefined;

  // Display text
  const displayStep = isCompleted ? totalSteps : currentStep + 1;

  return (
    <Stack
      {...rootProps}
      ref={ref}
      role="group"
      aria-label={rootProps["aria-label"]}
      className={cx(styles.radialRoot, className)}
      direction="row"
      align="center"
      gap={24}
    >
      <VisuallyHidden>
        {isCompleted
          ? (completedLabel ?? "All steps completed")
          : isError && errorLabel}
      </VisuallyHidden>

      <div ref={svgContainerRef} className={styles.svgContainer} aria-hidden>
        <svg viewBox={`0 0 ${svgSize} ${svgSize}`} className={styles.svg}>
          <circle
            className={styles.radialTrack}
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
          />
          <circle
            className={styles.indicator({ status })}
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            strokeDasharray={dashArray}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className={styles.centerText}>
          <Text variant="uiLGBold">
            {displayStep} / {totalSteps}
          </Text>
        </div>
      </div>

      <div className={styles.labels} aria-hidden>
        <Text variant="uiLGBold" className={styles.currentLabel({ status })}>
          {isCompleted ? (completedLabel ?? "Completed") : currentStepLabel}
        </Text>
        {nextStepLabel && (
          <Text variant="uiMD" className={styles.nextLabel}>
            Next: {nextStepLabel}
          </Text>
        )}
      </div>
    </Stack>
  );
});
