import React from "react";
import { commonTests } from "../../../../tests/common-test-utils";
import { ActionIconButton } from "./ActionIconButton";

const ThumbsUpIcon = jest.fn();

commonTests(<ActionIconButton icon={<ThumbsUpIcon />} aria-label="Ok" />);
