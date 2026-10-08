import type { StackOwnProps as BaseStackOwnProps } from "../base/Stack/BaseStackOwnProps";
import type { StackOwnProps as StackComponentOwnProps } from "../Stack/StackOwnProps";

export type StackOwnProps = BaseStackOwnProps & StackComponentOwnProps;

export type { BaseStackOwnProps, StackComponentOwnProps };
