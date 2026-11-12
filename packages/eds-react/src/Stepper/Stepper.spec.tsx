import React from "react";
import { render, screen } from "@testing-library/react";
import Stepper from "@epicgames/eds-react/Stepper";
import { commonTests } from "../../../../tests/common-test-utils";

window.ResizeObserver = jest.fn();
window.ResizeObserver.prototype.observe = jest.fn();
window.ResizeObserver.prototype.unobserve = jest.fn();
window.ResizeObserver.prototype.disconnect = jest.fn();

const steps = [
  "Agreement",
  "Store information",
  "Creator code",
  "Trader Verification",
];

commonTests(
  <Stepper
    aria-label="Registration steps"
    currentStep={0}
    completedLabel="Completed"
    steps={steps}
  />
);

commonTests(
  <Stepper
    aria-label="Registration steps"
    currentStep={0}
    completedLabel="Completed"
    layout="radial"
    steps={steps}
  />,
  { noRootRefTest: true }
);

describe("Stepper layout prop", () => {
  it("layout prop takes precedence over orientation", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        layout="radial"
        orientation="vertical"
        steps={steps}
      />
    );

    // Radial renders a group element, not an ordered list
    expect(screen.getByRole("group")).toBeInTheDocument();
  });

  it("renders radial layout with role=group", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        layout="radial"
        steps={steps}
      />
    );

    expect(
      screen.getByRole("group", { name: "Registration steps" })
    ).toBeInTheDocument();
  });
});

describe("horizontal layout", () => {
  it("renders an ordered list", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={0}
        completedLabel="Completed"
        steps={steps}
      />
    );
    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(steps.length);
  });

  it("marks current step with aria-current", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        steps={steps}
      />
    );
    const items = screen.getAllByRole("listitem");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[0]).not.toHaveAttribute("aria-current", "step");
    expect(items[2]).not.toHaveAttribute("aria-current", "step");
  });

  it("renders all step labels", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={0}
        completedLabel="Completed"
        steps={steps}
      />
    );
    steps.forEach(step => {
      expect(screen.getByText(step)).toBeInTheDocument();
    });
  });

  it("shows completed label for past steps", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={2}
        completedLabel="Completed"
        steps={steps}
      />
    );
    // Steps 0 and 1 should show "Completed" visually hidden
    const completedLabels = screen.getAllByText(". Completed");
    expect(completedLabels.length).toBe(2);
  });
});

describe("vertical layout", () => {
  it("renders an ordered list for vertical layout", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={0}
        completedLabel="Completed"
        layout="vertical"
        steps={steps}
      />
    );
    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(steps.length);
  });

  it("marks current step with aria-current in vertical", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={2}
        completedLabel="Completed"
        layout="vertical"
        steps={steps}
      />
    );
    const items = screen.getAllByRole("listitem");
    expect(items[2]).toHaveAttribute("aria-current", "step");
  });
});

describe("orientation prop (deprecated)", () => {
  it("renders vertical layout via orientation prop", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={0}
        completedLabel="Completed"
        orientation="vertical"
        steps={steps}
      />
    );
    expect(screen.getByRole("list")).toBeInTheDocument();
  });
});

describe("completed state", () => {
  it("marks all steps as completed", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={3}
        completedLabel="Completed"
        completed
        steps={steps}
      />
    );
    const completedLabels = screen.getAllByText(". Completed");
    expect(completedLabels.length).toBe(steps.length);
  });

  it("completed with vertical layout", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={3}
        completedLabel="Completed"
        completed
        layout="vertical"
        steps={steps}
      />
    );
    const completedLabels = screen.getAllByText(". Completed");
    expect(completedLabels.length).toBe(steps.length);
  });
});

describe("error state", () => {
  it("shows error on current step", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        errorLabel="Error"
        error
        steps={steps}
      />
    );
    expect(screen.getByText(". Error")).toBeInTheDocument();
  });

  it("completed + error shows error on current step, success on others", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        errorLabel="Error"
        error
        completed
        steps={steps}
      />
    );
    // Current step with error should show error, others should show completed
    expect(screen.getByText(". Error")).toBeInTheDocument();
    const completedLabels = screen.getAllByText(". Completed");
    expect(completedLabels.length).toBe(3);
  });

  it("shows error in vertical layout", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={0}
        completedLabel="Completed"
        errorLabel="Error"
        error
        layout="vertical"
        steps={steps}
      />
    );
    expect(screen.getByText(". Error")).toBeInTheDocument();
  });
});

describe("radial layout", () => {
  it("displays current step count and total", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        layout="radial"
        steps={steps}
      />
    );
    expect(screen.getByText("2 / 4")).toBeInTheDocument();
  });

  it("displays current step label", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        layout="radial"
        steps={steps}
      />
    );
    expect(screen.getByText("Store information")).toBeInTheDocument();
  });

  it("displays next step label", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        layout="radial"
        steps={steps}
      />
    );
    expect(screen.getByText(/Next: Creator code/)).toBeInTheDocument();
  });

  it("does not display next label on last step", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={3}
        completedLabel="Completed"
        layout="radial"
        steps={steps}
      />
    );
    expect(screen.queryByText(/Next:/)).not.toBeInTheDocument();
  });

  it("shows completed state in radial", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={3}
        completedLabel="Completed"
        completed
        layout="radial"
        steps={steps}
      />
    );
    expect(screen.getByText("4 / 4")).toBeInTheDocument();
    // Radial layout renders the completed label twice when `completed` is
    // true: once in a VisuallyHidden element for screen readers and once
    // as the visible current-step label.
    const completedTexts = screen.getAllByText("Completed");
    expect(completedTexts).toHaveLength(2);
  });

  it("shows error state in radial", () => {
    render(
      <Stepper
        aria-label="Registration steps"
        currentStep={1}
        completedLabel="Completed"
        errorLabel="Error"
        error
        layout="radial"
        steps={steps}
      />
    );
    expect(screen.getByText("Error")).toBeInTheDocument();
  });
});
