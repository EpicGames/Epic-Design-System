import { type ScrollPosition } from "../Modal";

export const getScrollPosition = ({
  scrollTop,
  scrollHeight,
  clientHeight,
}: {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
}): ScrollPosition => {
  if (scrollTop < 4) {
    return "top";
  } else if (scrollTop > scrollHeight - clientHeight - 4) {
    return "bottom";
  }
  return "middle";
};
