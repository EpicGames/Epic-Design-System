import React from "react";
import { getValidChildren } from "../../internal/getValidChildren";
import { ModalHeader } from "../ModalHeader";
import { ModalFooter } from "../ModalFooter";

type ModalChildrenAnalysis = {
  headerTitle: React.ReactNode | undefined;
  fullWidthButtons: boolean;
};

export function useModalChildren(
  children: React.ReactNode
): ModalChildrenAnalysis {
  return React.useMemo(() => {
    let foundHeaderTitle: React.ReactNode | undefined;
    let foundFullWidthButtons = false;

    // Use getValidChildren to handle fragments and arrays
    const validChildren = getValidChildren(children, true);

    validChildren.forEach(child => {
      const displayName = (child.type as { displayName?: string })?.displayName;

      if (displayName === "ModalHeader" || child.type === ModalHeader) {
        const props = child.props as Record<string, unknown>;
        if ("title" in props) {
          foundHeaderTitle = props.title as React.ReactNode;
        }
      } else if (displayName === "ModalFooter" || child.type === ModalFooter) {
        const props = child.props as Record<string, unknown>;
        if (
          "fullWidthButtons" in props &&
          typeof props.fullWidthButtons === "boolean"
        ) {
          foundFullWidthButtons = props.fullWidthButtons;
        }
      }
    });

    return {
      headerTitle: foundHeaderTitle,
      fullWidthButtons: foundFullWidthButtons,
    };
  }, [children]);
}
