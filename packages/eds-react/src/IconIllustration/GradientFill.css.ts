import tokens from "@epicgames/eds-tokens";

export type GradientKey = keyof typeof tokens.gradientComponents;
type GradientToken = {
  angle: string;
  stops: Record<string, string>;
};

export const gradients = tokens.gradientComponents as Record<
  GradientKey,
  GradientToken
>;
