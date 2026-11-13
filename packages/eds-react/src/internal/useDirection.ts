// Radix direction context, read by stable components. `next/` components read
// `useEDSDirection` from `internal/direction` instead.
import { useDirection } from "@radix-ui/react-direction";

type Direction = ReturnType<typeof useDirection>;

export { type Direction, useDirection };
