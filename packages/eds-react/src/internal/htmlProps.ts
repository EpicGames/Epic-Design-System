import { type ComponentPropsWithRef } from "react";
import { type PolymorphicProps as BasePolymorphicProps } from "../base/Box";

type RemovedHtmlProps = "defaultValue" | "defaultChecked";

export type Props<
  Component extends React.ElementType,
  OwnProps = object,
> = OwnProps &
  Omit<ComponentPropsWithRef<Component>, RemovedHtmlProps | keyof OwnProps>;

export type PolymorphicProps<
  Component extends React.ElementType,
  OwnProps = object,
  RemovedProps extends string = "",
> = BasePolymorphicProps<Component, OwnProps, RemovedHtmlProps | RemovedProps>;
