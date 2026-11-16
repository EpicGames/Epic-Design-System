import React from "react";
import { Icon } from "../Icon";
import { createIcon } from "../utils/createIcon";
import { isIcon } from "./isIcon";

describe("isIcon", () => {
  it("should identify Icon component", () => {
    const element = <Icon />;
    expect(isIcon(element)).toBe(true);
  });

  it("should identify icon created with createIcon", () => {
    const TestIcon = createIcon(<path />, "TestIcon");
    const element = <TestIcon />;
    expect(isIcon(element)).toBe(true);
  });

  it("should not identify non-icon components", () => {
    const NotAnIcon = () => <div>Not an icon</div>;
    NotAnIcon.displayName = "SomeComponent";
    const element = <NotAnIcon />;
    expect(isIcon(element)).toBe(false);
  });

  it("should identify icons with names ending in Icon", () => {
    const CustomIcon = React.forwardRef<SVGSVGElement>((props, ref) => (
      <Icon ref={ref} {...props} />
    ));
    CustomIcon.displayName = "CustomIcon";
    const element = <CustomIcon />;
    expect(isIcon(element)).toBe(true);
  });
});
