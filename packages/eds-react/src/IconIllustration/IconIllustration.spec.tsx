import React from "react";
import { render, screen } from "@testing-library/react";
import GamepadIcon from "@epicgames/eds-react/icons/GamepadIcon";
import IconIllustration from "@epicgames/eds-react/IconIllustration";
import { commonTests } from "../../../../tests/common-test-utils";
import { iconIllustrationClasses, glowLayer } from "./IconIllustration.css";

commonTests(<IconIllustration icon={<GamepadIcon />} />);

// TODO(tests): move ref-forwarding test to common tests
test("forwards the ref", () => {
  const ref = React.createRef<HTMLDivElement>();
  const id = "IconIllustration";
  render(
    <IconIllustration data-testid={id} icon={<GamepadIcon />} ref={ref} />
  );

  const elem = screen.getByTestId(id);
  expect(ref.current).toBe(elem);
});

test("resizes correctly", () => {
  const id = "IconIllustration";

  render(
    <IconIllustration data-testid={id} icon={<GamepadIcon />} size="sm" />
  );

  expect(screen.getByTestId(id)).toHaveClass(
    iconIllustrationClasses.classNames.variants.size.sm
  );
});

test("applies the glow effect", () => {
  const id = "IconIllustration";

  render(<IconIllustration data-testid={id} icon={<GamepadIcon />} glow />);

  const elem = screen.getByTestId(id);

  // eslint-disable-next-line testing-library/no-node-access
  const spotLightAnimation = elem.querySelector(
    `.${glowLayer} animateTransform`
  );

  expect(elem).toHaveClass(
    iconIllustrationClasses.classNames.variants.glow.true
  );

  // animateTransform is conditionally rendered when `glow` is true
  expect(spotLightAnimation).not.toBeNull();
});
