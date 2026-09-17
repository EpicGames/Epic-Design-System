import Stack from "@eds/react/next/Stack";
import React from "react";
import { expectError, expectType } from "tsd-lite";

// Gap props accept steps on the Evo `next` dimension scale.
expectType(<Stack gap={16} />);
expectType(<Stack gap={0} />);
// Steps that exist only on the Evo scale.
expectType(<Stack gap={7} />);
expectType(<Stack gap={36} />);
expectType(<Stack rowGap={72} columnGap={112} />);

expectError(<Stack gap={9999} />);
expectError(<Stack rowGap={9999} />);
expectError(<Stack columnGap={9999} />);

// Steps that exist only on the legacy scale must not type-check.
expectError(<Stack gap={18} />);
expectError(<Stack gap={96} />);
expectError(<Stack gap={128} />);
expectError(<Stack gap={160} />);
expectError(<Stack rowGap={18} />);
expectError(<Stack columnGap={18} />);
// Off-scale values are rejected outright.
expectError(<Stack gap={17} />);

// Polymorphic props are typed against the chosen element.
expectType(<Stack as="ul" />);
expectError(<Stack as="ul" href="/somewhere" />);
expectType(<Stack as="a" href="/somewhere" />);
