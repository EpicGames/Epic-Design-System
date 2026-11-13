// Runs the shared JSDoc serializer over fixed cases and prints the results,
// so the CommonJS Jest suite can assert on an ES module.
import {
  Leaf,
  jsonToNestedValue,
  renderJsDoc,
  serializeWithDocs,
  tokenDescription,
} from "../../config/formatters/withDocs.js";

const plain = {
  a: { b: 1, c: "two", d: [1, { e: 2 }], f: {}, g: undefined },
  h: null,
};
const leaves = {
  a: {
    b: new Leaf({ value: 1, description: "first" }),
    c: new Leaf({ value: "two" }),
    d: new Leaf({ value: [1, { e: 2 }], description: "list" }),
    f: {},
    g: new Leaf({ value: undefined, description: "dropped" }),
  },
  h: null,
};

process.stdout.write(
  JSON.stringify({
    plainJson: JSON.stringify(plain, null, 2),
    plainSerialized: serializeWithDocs(plain),
    leavesWith: serializeWithDocs(leaves),
    raw: serializeWithDocs({
      x: new Leaf({ raw: "string", description: "d" }),
    }),
    precedence: [
      tokenDescription({
        $description: "dtcg",
        description: "d",
        comment: "c",
      }),
      tokenDescription({ description: "d", comment: "c" }),
      tokenDescription({ comment: "c" }),
      tokenDescription({ $description: " ", description: "", comment: "c" }),
      tokenDescription({ comment: "" }) ?? null,
      tokenDescription({}) ?? null,
    ],
    falsy: serializeWithDocs(
      jsonToNestedValue({
        zero: { value: 0, $value: 9, comment: "zero" },
        empty: { value: "", $value: "fallback" },
        dtcgZero: { $value: 0 },
        dtcgEmpty: { $value: "" },
        missing: { value: undefined, $value: "dtcg" },
      })
    ),
    terminator: renderJsDoc("closes */ early", "  "),
    multiline: renderJsDoc("line one\nline two\r\n\nline four", "  "),
  })
);
