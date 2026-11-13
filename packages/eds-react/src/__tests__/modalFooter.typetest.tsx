import React from "react";
import { expectAssignable, expectError, expectNotAssignable } from "tsd-lite";
import Button from "@epicgames/eds-react/Button";
import { ModalFooter, type ModalFooterProps } from "@epicgames/eds-react/Modal";

// `<Button>` elements are what ModalFooter renders, so they type-check.
expectAssignable<ModalFooterProps>({
  closeButton: <Button>Cancel</Button>,
  submitButton: <Button>Submit</Button>,
});
expectAssignable<ModalFooterProps["closeButton"]>(<Button>Cancel</Button>);
expectAssignable<ModalFooterProps["submitButton"]>(<Button>Submit</Button>);

// Both slots stay optional.
expectAssignable<ModalFooterProps>({});
expectAssignable<React.ReactElement>(<ModalFooter />);

// A props object renders nothing at runtime, so it is a type error.
expectNotAssignable<ModalFooterProps>({ closeButton: { children: "Cancel" } });
expectNotAssignable<ModalFooterProps>({ submitButton: { children: "Submit" } });
expectError(<ModalFooter closeButton={{ children: "Cancel" }} />);
expectError(<ModalFooter submitButton={{ children: "Submit" }} />);
