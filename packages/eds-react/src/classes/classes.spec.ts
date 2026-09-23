import fs from "node:fs";
import path from "node:path";
import * as buttonConstructionModule from "../Button/buttonConstruction";
import * as buttonClassesModule from "../Button/buttonClasses.css";
import * as switchConstructionModule from "../Switch/switchConstruction";
import * as switchClassesModule from "../Switch/switchClasses.css";
import * as textConstructionModule from "../Text/textConstruction";
import * as textClassesModule from "../Text/textClasses.css";
import * as textFieldConstructionModule from "../TextField/textFieldConstruction";
import * as textFieldClassesModule from "../TextField/textFieldClasses.css";
import * as buttonShim from "./Button";
import * as switchShim from "./Switch";
import * as textShim from "./Text";
import * as textFieldShim from "./TextField";
import * as barrel from "./index";

const srcDir = path.resolve(__dirname, "..");

const contracts = [
  {
    component: "Button",
    construction: buttonConstructionModule,
    classes: buttonClassesModule,
    shim: buttonShim,
  },
  {
    component: "Switch",
    construction: switchConstructionModule,
    classes: switchClassesModule,
    shim: switchShim,
  },
  {
    component: "Text",
    construction: textConstructionModule,
    classes: textClassesModule,
    shim: textShim,
  },
  {
    component: "TextField",
    construction: textFieldConstructionModule,
    classes: textFieldClassesModule,
    shim: textFieldShim,
  },
];

/**
 * Every `*Construction.ts` that has a sibling `*Classes.css.ts` is a published
 * contract and needs a shim. Constructions without that sibling are the internal
 * layer constructions, which are deliberately not exported.
 */
const publishedContractDirs = () => {
  const found: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        // `next/` is a separate generation with its own conventions.
        if (entry.name !== "next" && entry.name !== "classes") walk(full);
        continue;
      }
      if (!entry.name.endsWith("Construction.ts")) continue;
      const component = entry.name.replace("Construction.ts", "");
      const siblingClasses = path.join(dir, `${component}Classes.css.ts`);
      if (fs.existsSync(siblingClasses)) {
        found.push(component[0].toUpperCase() + component.slice(1));
      }
    }
  };
  walk(srcDir);
  return found.sort();
};

describe("class contract export surface", () => {
  it("has a shim for every published contract", () => {
    expect(publishedContractDirs()).toEqual(
      contracts.map(c => c.component).sort()
    );
    for (const { component } of contracts) {
      expect(
        fs.existsSync(path.join(srcDir, "classes", `${component}.ts`))
      ).toBe(true);
    }
  });

  describe.each(contracts)("$component", ({ construction, classes, shim }) => {
    it("re-exports every published construction value", () => {
      const published = Object.keys(construction).filter(
        name => !name.endsWith("OwnClasses")
      );
      expect(published.length).toBeGreaterThan(0);
      expect(Object.keys(shim)).toEqual(expect.arrayContaining(published));
    });

    it("re-exports every classes value", () => {
      expect(Object.keys(shim)).toEqual(
        expect.arrayContaining(Object.keys(classes))
      );
    });

    it("does not re-export the layer-local *OwnClasses", () => {
      const ownClasses = Object.keys(construction).filter(name =>
        name.endsWith("OwnClasses")
      );
      // At most one: a bottom-layer component like Text composes nothing and
      // so has no OwnClasses split at all.
      expect(ownClasses.length).toBeLessThanOrEqual(1);
      for (const name of ownClasses) {
        expect(shim).not.toHaveProperty(name);
      }
    });

    it("re-exports no React component", () => {
      for (const value of Object.values(shim)) {
        expect(typeof value === "function" && "$$typeof" in value).toBe(false);
        expect(value).not.toHaveProperty("$$typeof");
      }
    });
  });

  it("the barrel re-exports every shim value", () => {
    for (const { shim } of contracts) {
      expect(Object.keys(barrel)).toEqual(
        expect.arrayContaining(Object.keys(shim))
      );
    }
  });
});
