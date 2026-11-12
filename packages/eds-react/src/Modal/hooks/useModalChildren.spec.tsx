import React from "react";
import { renderHook } from "@testing-library/react";
import { ModalHeader } from "../ModalHeader";
import { ModalContent } from "../ModalContent";
import { ModalFooter } from "../ModalFooter";
import { useModalChildren } from "./useModalChildren";

describe("useModalChildren", () => {
  it("extracts title from ModalHeader", () => {
    const children = (
      <>
        <ModalHeader title="Test Title" closeLabel="Close" />
        <ModalContent>Content</ModalContent>
      </>
    );

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.headerTitle).toBe("Test Title");
    expect(result.current.fullWidthButtons).toBe(false);
  });

  it("extracts fullWidthButtons from ModalFooter", () => {
    const children = (
      <>
        <ModalHeader title="Title" closeLabel="Close" />
        <ModalContent>Content</ModalContent>
        <ModalFooter fullWidthButtons={true} />
      </>
    );

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.fullWidthButtons).toBe(true);
  });

  it("handles ModalHeader without title", () => {
    const children = (
      <>
        <ModalHeader closeLabel="Close" />
        <ModalContent>Content</ModalContent>
      </>
    );

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.headerTitle).toBeUndefined();
  });

  it("handles ModalFooter with fullWidthButtons=false", () => {
    const children = (
      <>
        <ModalContent>Content</ModalContent>
        <ModalFooter fullWidthButtons={false} />
      </>
    );

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.fullWidthButtons).toBe(false);
  });

  it("handles ModalFooter without fullWidthButtons prop", () => {
    const children = (
      <>
        <ModalContent>Content</ModalContent>
        <ModalFooter />
      </>
    );

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.fullWidthButtons).toBe(false);
  });

  it("handles ModalContent without extracting any props", () => {
    const children = <ModalContent>Content</ModalContent>;

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.headerTitle).toBeUndefined();
    expect(result.current.fullWidthButtons).toBe(false);
  });

  it("handles fragments correctly", () => {
    const children = (
      <React.Fragment>
        <ModalHeader title="Title" closeLabel="Close" />
        <ModalContent>Content</ModalContent>
      </React.Fragment>
    );

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.headerTitle).toBe("Title");
    expect(result.current.fullWidthButtons).toBe(false);
  });

  it("handles nested fragments", () => {
    const children = (
      <>
        <ModalHeader title="Title" closeLabel="Close" />
        <>
          <ModalContent>Content</ModalContent>
          <ModalFooter fullWidthButtons={true} />
        </>
      </>
    );

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.headerTitle).toBe("Title");
    expect(result.current.fullWidthButtons).toBe(true);
  });

  it("handles single child without fragment", () => {
    const children = <ModalContent>Content</ModalContent>;

    const { result } = renderHook(() => useModalChildren(children));

    expect(result.current.headerTitle).toBeUndefined();
    expect(result.current.fullWidthButtons).toBe(false);
  });

  it("returns default values for empty children", () => {
    const { result } = renderHook(() => useModalChildren(null));

    expect(result.current.headerTitle).toBeUndefined();
    expect(result.current.fullWidthButtons).toBe(false);
  });

  it("memoizes result when children don't change", () => {
    const children = (
      <>
        <ModalHeader title="Title" closeLabel="Close" />
        <ModalContent>Content</ModalContent>
      </>
    );

    const { result, rerender } = renderHook(() => useModalChildren(children));

    const firstResult = result.current;
    rerender();
    const secondResult = result.current;

    expect(firstResult).toBe(secondResult);
  });

  it("updates result when children change", () => {
    const { result, rerender } = renderHook(
      ({ children }) => useModalChildren(children),
      {
        initialProps: {
          children: (
            <>
              <ModalHeader title="Title 1" closeLabel="Close" />
              <ModalContent>Content</ModalContent>
            </>
          ),
        },
      }
    );

    expect(result.current.headerTitle).toBe("Title 1");

    rerender({
      children: (
        <>
          <ModalHeader title="Title 2" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </>
      ),
    });

    expect(result.current.headerTitle).toBe("Title 2");
  });
});
