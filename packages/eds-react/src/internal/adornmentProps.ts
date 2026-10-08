import { isButton } from "./isButton";
import { isIcon } from "./isIcon";

export const adornmentProps = <C>(
  element: React.ReactNode,
  iconSizeProps?: Partial<C>,
  buttonSizeProps?: Partial<C>,
  disabled?: boolean
) => {
  if (isIcon(element)) {
    return {
      ...(iconSizeProps ? iconSizeProps : { size: 20 }),
      color: "secondary",
    } as Partial<C>;
  } else if (isButton(element)) {
    return {
      ...(buttonSizeProps ? buttonSizeProps : { size: "sm" }),
      variant: "ghost",
      disabled,
    } as Partial<C>;
  } else {
    return {};
  }
};
