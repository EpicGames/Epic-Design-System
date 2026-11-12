"use client";

import React from "react";
import type { StoryObj } from "@storybook/react";
import { themeVars } from "../../../theme";
import { Button } from "../../../Button";

type ComponentArgs = {
  style: React.CSSProperties;
  subgrid: boolean;
  required: boolean;
  label: string;
  helperText: string;
  value: string;
  onChange: (value: string) => void;
};
type Component = React.FC<Partial<ComponentArgs>>;

type StoryArgs = {
  subgrid: boolean;
  wrapper: "grid" | "flex";
  from: "start" | "end";
  columns: number;
};
type Story = StoryObj<ComponentArgs & StoryArgs>;

type FieldConfig = {
  label?: string | undefined;
  helperText?: string | undefined;
  "aria-label"?: string;
};

export const getSubgridStory = <T extends object>(
  args?: Partial<T>,
  options?: {
    /** Custom field configurations. If provided, overrides default 4-field setup */
    fields?: FieldConfig[];
    /** Width of each column in the grid. @default "160px" */
    columnWidth?: string;
  }
): Story => ({
  render: ({ subgrid, wrapper, from, columns, ...args }, context) => {
    const columnWidth = options?.columnWidth ?? "160px";

    const ControlledComponent: Component = ({ style, ...props }) => {
      const [value, setValue] = React.useState(args.value);

      const Component = context.component as Component;

      return (
        <Component
          {...props}
          value={value}
          onChange={value => setValue(value)}
          style={{
            ...style,
            ...(wrapper === "flex"
              ? {
                  width: columnWidth,
                  flexShrink: 0,
                }
              : undefined),
          }}
        />
      );
    };

    ControlledComponent.displayName = context.component?.displayName;

    const fieldConfigs: FieldConfig[] = options?.fields ?? [
      {},
      {
        label: `Long Long Long Long Long Long ${args.label}`,
        helperText: undefined,
      },
      {
        label: undefined,
        "aria-label": args.label,
        helperText: `Long Long Long Long Long Long Long Long Long Long ${args.helperText}`,
      },
      {
        label: undefined,
        "aria-label": args.label,
        helperText: undefined,
      },
    ];

    const fields = fieldConfigs.map((config, index) => (
      <ControlledComponent
        key={index}
        {...args}
        {...config}
        subgrid={subgrid}
      />
    ));

    return (
      <div
        style={{
          ...(wrapper === "grid"
            ? {
                display: "grid",
                gridTemplateColumns: `repeat(${columns}, ${columnWidth}) min-content`,
              }
            : {
                display: "flex",
              }),
          columnGap: themeVars.size.dimension[8],
          padding: themeVars.size.dimension[4],
          overflowX: "auto",
        }}
      >
        {from === "start" ? fields.splice(0, columns) : fields.splice(-columns)}
        <Button
          size="lg"
          style={{ gridRow: subgrid ? (columns === 1 ? "1" : "2") : undefined }}
        >
          Button
        </Button>
      </div>
    );
  },
  parameters: {
    controls: { include: ["subgrid", "wrapper", "from", "columns"] },
  },
  argTypes: {
    subgrid: { control: "boolean" },
    wrapper: {
      control: "inline-radio",
      options: ["flex", "grid"],
    },
    from: {
      control: "inline-radio",
      options: ["start", "end"],
    },
    columns: {
      control: {
        type: "range",
        min: 1,
        max: options?.fields?.length ?? 4,
        step: 1,
      },
    },
  },
  args: {
    ...args,
    required: false,
    subgrid: true,
    wrapper: "grid",
    from: "start",
    columns: options?.fields?.length ?? 4,
  },
});
