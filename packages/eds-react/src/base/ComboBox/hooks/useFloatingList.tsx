"use client";

import React from "react";
import { useState, useRef, type RefObject } from "react";
import {
  autoUpdate,
  size as floatingSize,
  useDismiss,
  useFloating,
  useInteractions,
  useListNavigation,
  useTypeahead,
  type MiddlewareState,
  type UseFloatingReturn,
  type UseInteractionsReturn,
  autoPlacement,
  useRole,
  shift,
} from "@floating-ui/react";
import { themeVars } from "../../../theme";
import { type BaseComboBoxProps } from "../../..";
import { usePreviousValue } from "../../../internal/usePreviousValue";
import {
  borderWidth_1,
  dimension_px_16,
} from "../../../internal/tokenValues.css";
import { createOffsetMiddleware } from "./offset";
import { popupSizing } from "./popupSizing";

type UseFloatingListProps<
  Value extends number | string,
  IsMulti extends boolean = false,
  IsSearchable extends boolean = true,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
> = {
  activeIndex: number | null;
  setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>;
  buttonRef: RefObject<HTMLDivElement | null>;
  controlRef: RefObject<HTMLDivElement | null>;
  indicatorsContainerRef: RefObject<HTMLDivElement | null>;
  listContainerRef: RefObject<HTMLDivElement | null>;
  menuPlacement: NonNullable<
    BaseComboBoxProps<
      Value,
      IsMulti,
      IsSearchable,
      IsClearable,
      IsVirtualized
    >["menuPlacement"]
  >;
  menuStyle?: React.CSSProperties;
  open?: boolean;
  readOnly?: boolean;
  searchable?: boolean;
  setOpen: (value: React.SetStateAction<boolean>) => void;
  size: NonNullable<
    BaseComboBoxProps<
      Value,
      IsMulti,
      IsSearchable,
      IsClearable,
      IsVirtualized
    >["size"]
  >;
  startAdornmentRef: RefObject<SVGSVGElement | null>;
  inputContainerRef: RefObject<HTMLDivElement | null>;
  inline?: boolean;
  singleLine?: boolean;
  autoWidth?: boolean;
  typeaheadListRef?: React.MutableRefObject<Array<string | null>>;
  selectedIndex?: number | null;
} & Pick<
  BaseComboBoxProps<Value, IsMulti, IsSearchable, IsClearable, IsVirtualized>,
  "value" | "virtualized" | "multiple"
>;

type UseFloatingListReturnValues = {
  currentMenuPlacement: MiddlewareState["placement"];
  listRefs: React.MutableRefObject<(HTMLElement | null)[]>;
  hasEnoughSpaceOnBottom?: boolean | null;
} & UseFloatingReturn<HTMLDivElement> &
  UseInteractionsReturn;

const useFloatingList: <
  Value extends number | string,
  IsMulti extends boolean = false,
  IsSearchable extends boolean = true,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
>(
  props: UseFloatingListProps<
    Value,
    IsMulti,
    IsSearchable,
    IsClearable,
    IsVirtualized
  >
) => UseFloatingListReturnValues = function useFloatingList<
  Value extends number | string,
  IsMulti extends boolean = false,
  IsSearchable extends boolean = true,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
>(
  props: UseFloatingListProps<
    Value,
    IsMulti,
    IsSearchable,
    IsClearable,
    IsVirtualized
  >
) {
  const {
    activeIndex,
    buttonRef,
    controlRef,
    indicatorsContainerRef,
    listContainerRef,
    menuPlacement: menuPlacementProp,
    menuStyle,
    multiple,
    open,
    readOnly,
    searchable,
    setActiveIndex,
    setOpen,
    size,
    startAdornmentRef,
    value,
    inputContainerRef,
    virtualized,
    inline,
    singleLine,
    autoWidth,
    typeaheadListRef,
    selectedIndex,
  } = props;
  const listRefs = useRef<Array<HTMLElement | null>>([]);
  const [currentMenuPlacement, setCurrentMenuPlacement] =
    useState<MiddlewareState["placement"]>("bottom");

  const getThemeVarValue = React.useCallback(
    (themeVar: string) => {
      let result = 0;
      if (inputContainerRef.current) {
        result = parseInt(
          getComputedStyle(inputContainerRef.current).getPropertyValue(
            themeVar.replace("var(", "").replace(")", "")
          )
        );
      }
      return result;
    },
    [inputContainerRef]
  );

  /**
   * Start of automatic menu positioning logic.
   */
  const timeoutRef = useRef<number | null>(null);

  const [hasEnoughSpaceOnBottom, setHasEnoughSpaceOnBottom] = React.useState<
    boolean | null
  >(null);

  const calculateBottomSpace = React.useCallback(() => {
    if (
      menuPlacementProp === "auto" &&
      listContainerRef.current &&
      inputContainerRef.current &&
      window.visualViewport
    ) {
      const rect = inputContainerRef.current.getBoundingClientRect();
      const top =
        rect.top +
        rect.height +
        getThemeVarValue(themeVars.input.gap.px.vertical); // Height and dist is added because list would be rendered on bottom edge of the field.
      const spaceOnBottom = window.visualViewport.height - top;
      setHasEnoughSpaceOnBottom(
        spaceOnBottom >= listContainerRef.current.scrollHeight
      );
    }
  }, [
    listContainerRef,
    menuPlacementProp,
    inputContainerRef,
    getThemeVarValue,
  ]);

  const prevOpenValue = usePreviousValue(open);
  /* Debounce for every render to check if we need to reposition the menu.
     We could have a listener for resize event of the window but the component is rerendered on every time window is resized.
     Also it's impossible to add listener for all scroll events, but on scroll the component is also rerendered. */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    if (open && !prevOpenValue) {
      calculateBottomSpace(); // Calculate immediately because it was just opened.
    } else if (listContainerRef.current) {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        calculateBottomSpace();
      }, 300);
    } else {
      setHasEnoughSpaceOnBottom(null); // Can't get the space if there's no list open.
    }
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  });
  /**
   * End of automatic menu positioning logic.
   */

  const floatingData = useFloating<HTMLInputElement>({
    whileElementsMounted: autoUpdate,
    open,
    onOpenChange: (open, e) => {
      if (e) {
        // Ignore open state change if it comes from clicking the following elements because they have their own handlers.
        const buttonNotClicked =
          !buttonRef.current || e.target !== buttonRef.current;
        const containerNotClicked =
          !inputContainerRef.current || e.target !== inputContainerRef.current;
        const startAdornmentNotClicked =
          !startAdornmentRef.current || e.target !== startAdornmentRef.current;
        if (
          buttonNotClicked &&
          containerNotClicked &&
          startAdornmentNotClicked &&
          !readOnly
        ) {
          setOpen(open);
        }
      }
    },
    middleware: [
      autoPlacement(
        {
          allowedPlacements:
            menuPlacementProp === "auto"
              ? hasEnoughSpaceOnBottom
                ? inline || autoWidth
                  ? ["bottom-start"]
                  : ["bottom"]
                : inline || autoWidth
                  ? ["top-start", "bottom-start"]
                  : ["top", "bottom"]
              : Array.isArray(menuPlacementProp)
                ? menuPlacementProp
                : [menuPlacementProp],
        },
        [menuPlacementProp, hasEnoughSpaceOnBottom]
      ),
      createOffsetMiddleware(
        {
          refs: {
            controlRef,
            inputContainerRef,
            startAdornmentRef,
            indicatorsContainerRef,
          },
          getThemeVarValue,
          size,
          variant: {
            searchable: Boolean(searchable),
            multiple: Boolean(multiple),
            singleLine: Boolean(singleLine),
          },
          borderWidth: parseInt(borderWidth_1),
          onPlacementChange: setCurrentMenuPlacement,
        },
        [searchable, size, value]
      ),
      ...(inline
        ? [
            shift({
              padding: parseInt(dimension_px_16),
            }),
          ]
        : []),
      floatingSize(
        {
          apply({ availableHeight, elements }) {
            const controlWidth = controlRef.current
              ? controlRef.current.getBoundingClientRect().width
              : 0;

            const width = autoWidth
              ? controlWidth > 0 && controlRef.current?.style.width
                ? `${controlWidth}px` // After measurement: match the calculated control width
                : "fit-content" // During measurement: let content determine width
              : inline
                ? "fit-content"
                : `${controlWidth}px`;

            const listbox = elements.floating.firstElementChild;
            Object.assign(
              elements.floating.style,
              popupSizing({
                menuStyle,
                defaultWidth: width,
                availableHeight,
                virtualized,
                listboxBounds: listbox ? getComputedStyle(listbox) : undefined,
              })
            );
          },
          padding: parseInt(dimension_px_16),
        },
        [
          hasEnoughSpaceOnBottom,
          autoWidth,
          virtualized,
          menuStyle?.width,
          menuStyle?.minWidth,
          menuStyle?.maxWidth,
          menuStyle?.height,
          menuStyle?.minHeight,
          menuStyle?.maxHeight,
        ]
      ),
    ],
  });
  const { context } = floatingData;
  const role = useRole(context, { role: "listbox" });
  const dismiss = useDismiss(context);
  const listNav = useListNavigation(context, {
    listRef: listRefs,
    activeIndex,
    onNavigate: setActiveIndex,
    focusItemOnHover: false,
    virtual: true,
    loop: !virtualized, // For virtualized mode we make it loop the list with our custom code instead because this doesn't work.
  });
  const typeahead = useTypeahead(context, {
    listRef: typeaheadListRef ?? { current: [] },
    activeIndex,
    selectedIndex: selectedIndex ?? null,
    onMatch: index => {
      setActiveIndex(index);
      if (!open && !readOnly) {
        setOpen(true);
      }
    },
    enabled: !searchable && !readOnly,
  });
  const interactions = useInteractions([role, dismiss, listNav, typeahead]);
  return {
    currentMenuPlacement,
    listRefs,
    hasEnoughSpaceOnBottom,
    ...interactions,
    ...floatingData,
  };
};

export default useFloatingList;
