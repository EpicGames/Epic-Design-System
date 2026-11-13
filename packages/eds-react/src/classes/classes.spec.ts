import fs from "node:fs";
import path from "node:path";
import * as accordionConstructionModule from "../Accordion/accordionConstruction";
import * as accordionClassesModule from "../Accordion/accordionClasses.css";
import * as accordionGroupConstructionModule from "../AccordionGroup/accordionGroupConstruction";
import * as accordionGroupClassesModule from "../AccordionGroup/accordionGroupClasses.css";
import * as alertInlineConstructionModule from "../AlertInline/alertInlineConstruction";
import * as alertInlineClassesModule from "../AlertInline/alertInlineClasses.css";
import * as buttonConstructionModule from "../Button/buttonConstruction";
import * as buttonClassesModule from "../Button/buttonClasses.css";
import * as checkboxConstructionModule from "../Checkbox/checkboxConstruction";
import * as checkboxClassesModule from "../Checkbox/checkboxClasses.css";
import * as counterConstructionModule from "../Counter/counterConstruction";
import * as counterClassesModule from "../Counter/counterClasses.css";
import * as counterSizeMapModule from "../Counter/counterSizeMap";
import * as dividerConstructionModule from "../Divider/dividerConstruction";
import * as dividerClassesModule from "../Divider/dividerClasses.css";
import * as iconConstructionModule from "../Icon/iconConstruction";
import * as iconClassesModule from "../Icon/iconClasses.css";
import * as iconButtonConstructionModule from "../IconButton/iconButtonConstruction";
import * as iconButtonClassesModule from "../IconButton/iconButtonClasses.css";
import * as linkConstructionModule from "../Link/linkConstruction";
import * as linkClassesModule from "../Link/linkClasses.css";
import * as labelClassesModule from "../internal/Label/labelClasses.css";
import * as progressIndicatorConstructionModule from "../ProgressIndicator/progressIndicatorConstruction";
import * as progressIndicatorClassesModule from "../ProgressIndicator/progressIndicatorClasses.css";
import * as radioConstructionModule from "../Radio/radioConstruction";
import * as radioClassesModule from "../Radio/radioClasses.css";
import * as radioGroupConstructionModule from "../RadioGroup/radioGroupConstruction";
import * as radioGroupClassesModule from "../RadioGroup/radioGroupClasses.css";
import * as searchInputConstructionModule from "../SearchInput/searchInputConstruction";
import * as searchInputClassesModule from "../SearchInput/searchInputClasses.css";
import * as stackConstructionModule from "../Stack/stackConstruction";
import * as stackClassesModule from "../Stack/stackClasses.css";
import * as switchConstructionModule from "../Switch/switchConstruction";
import * as switchClassesModule from "../Switch/switchClasses.css";
import * as tabConstructionModule from "../Tab/tabConstruction";
import * as tabClassesModule from "../Tab/tabClasses.css";
import * as tabsConstructionModule from "../Tabs/tabsConstruction";
import * as tabsClassesModule from "../Tabs/tabsClasses.css";
import * as tagConstructionModule from "../Tag/tagConstruction";
import * as tagClassesModule from "../Tag/tagClasses.css";
import * as textConstructionModule from "../Text/textConstruction";
import * as textClassesModule from "../Text/textClasses.css";
import * as textFieldConstructionModule from "../TextField/textFieldConstruction";
import * as textFieldClassesModule from "../TextField/textFieldClasses.css";
import * as tooltipConstructionModule from "../Tooltip/tooltipConstruction";
import * as tooltipClassesModule from "../Tooltip/tooltipClasses.css";
import * as visuallyHiddenConstructionModule from "../base/VisuallyHidden/visuallyHiddenConstruction";
import * as visuallyHiddenClassesModule from "../base/VisuallyHidden/visuallyHiddenClasses.css";
import * as xButtonConstructionModule from "../XButton/xButtonConstruction";
import * as xButtonClassesModule from "../XButton/xButtonClasses.css";
import * as accordionShim from "./Accordion";
import * as accordionGroupShim from "./AccordionGroup";
import * as alertInlineShim from "./AlertInline";
import * as buttonShim from "./Button";
import * as checkboxShim from "./Checkbox";
import * as counterShim from "./Counter";
import * as dividerShim from "./Divider";
import * as iconShim from "./Icon";
import * as iconButtonShim from "./IconButton";
import * as linkShim from "./Link";
import * as labelShim from "./Label";
import * as progressIndicatorShim from "./ProgressIndicator";
import * as radioShim from "./Radio";
import * as radioGroupShim from "./RadioGroup";
import * as searchInputShim from "./SearchInput";
import * as stackShim from "./Stack";
import * as switchShim from "./Switch";
import * as tabShim from "./Tab";
import * as tabsShim from "./Tabs";
import * as tagShim from "./Tag";
import * as textShim from "./Text";
import * as textFieldShim from "./TextField";
import * as tooltipShim from "./Tooltip";
import * as visuallyHiddenShim from "./VisuallyHidden";
import * as xButtonShim from "./XButton";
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
  {
    component: "Stack",
    construction: stackConstructionModule,
    classes: stackClassesModule,
    shim: stackShim,
  },
  {
    component: "VisuallyHidden",
    construction: visuallyHiddenConstructionModule,
    classes: visuallyHiddenClassesModule,
    shim: visuallyHiddenShim,
  },
  {
    component: "Divider",
    construction: dividerConstructionModule,
    classes: dividerClassesModule,
    shim: dividerShim,
  },
  {
    component: "Icon",
    construction: iconConstructionModule,
    classes: iconClassesModule,
    shim: iconShim,
  },
  {
    component: "Tooltip",
    construction: tooltipConstructionModule,
    classes: tooltipClassesModule,
    shim: tooltipShim,
  },
  {
    component: "XButton",
    construction: xButtonConstructionModule,
    classes: xButtonClassesModule,
    shim: xButtonShim,
  },
  {
    component: "IconButton",
    construction: iconButtonConstructionModule,
    classes: iconButtonClassesModule,
    shim: iconButtonShim,
  },
  {
    component: "Checkbox",
    construction: checkboxConstructionModule,
    classes: checkboxClassesModule,
    shim: checkboxShim,
  },
  {
    component: "AlertInline",
    construction: alertInlineConstructionModule,
    classes: alertInlineClassesModule,
    shim: alertInlineShim,
  },
  {
    component: "Tag",
    construction: tagConstructionModule,
    classes: tagClassesModule,
    shim: tagShim,
  },
  {
    component: "Counter",
    construction: counterConstructionModule,
    classes: counterClassesModule,
    shim: counterShim,
  },
  {
    component: "Link",
    construction: linkConstructionModule,
    classes: linkClassesModule,
    shim: linkShim,
  },
  {
    component: "SearchInput",
    construction: searchInputConstructionModule,
    classes: searchInputClassesModule,
    shim: searchInputShim,
  },
  {
    component: "Radio",
    construction: radioConstructionModule,
    classes: radioClassesModule,
    shim: radioShim,
  },
  {
    component: "RadioGroup",
    construction: radioGroupConstructionModule,
    classes: radioGroupClassesModule,
    shim: radioGroupShim,
  },
  {
    component: "ProgressIndicator",
    construction: progressIndicatorConstructionModule,
    classes: progressIndicatorClassesModule,
    shim: progressIndicatorShim,
  },
  {
    component: "Accordion",
    construction: accordionConstructionModule,
    classes: accordionClassesModule,
    shim: accordionShim,
  },
  {
    component: "AccordionGroup",
    construction: accordionGroupConstructionModule,
    classes: accordionGroupClassesModule,
    shim: accordionGroupShim,
  },
  {
    component: "Tab",
    construction: tabConstructionModule,
    classes: tabClassesModule,
    shim: tabShim,
  },
  {
    component: "Tabs",
    construction: tabsConstructionModule,
    classes: tabsClassesModule,
    shim: tabsShim,
  },
];

/**
 * Static selector contracts which are useful to consumers, but whose
 * construction remains internal because it composes an internal layer.
 */
const classOnlyContracts = [
  {
    component: "Label",
    classes: labelClassesModule,
    shim: labelShim,
  },
];

const allClassContracts = [...contracts, ...classOnlyContracts];

/**
 * Every non-internal `*Construction.ts` that has a sibling `*Classes.css.ts` is
 * a published construction contract and needs a shim. Internal constructions
 * may still publish a separate static class contract.
 */
const publishedContractDirs = () => {
  const found: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "classes") walk(full);
        continue;
      }
      if (!entry.name.endsWith("Construction.ts")) continue;
      const component = entry.name.replace("Construction.ts", "");
      const siblingClasses = path.join(dir, `${component}Classes.css.ts`);
      const constructionSource = fs.readFileSync(full, "utf8");
      if (
        fs.existsSync(siblingClasses) &&
        !constructionSource.includes("* @internal")
      ) {
        found.push(component[0].toUpperCase() + component.slice(1));
      }
    }
  };
  walk(srcDir);
  return found.sort();
};

describe("class contract export surface", () => {
  it("publishes Counter's immutable semantic map separately from its construction", () => {
    expect(counterShim.CounterSizeMap).toBe(
      counterSizeMapModule.CounterSizeMap
    );
    expect(barrel.CounterSizeMap).toBe(counterSizeMapModule.CounterSizeMap);
    expect(counterConstructionModule).not.toHaveProperty("CounterSizeMap");
    expect(counterSizeMapModule.CounterSizeMap).toEqual({
      lg: 24,
      md: 20,
      sm: 16,
    });
    expect(Object.isFrozen(counterSizeMapModule.CounterSizeMap)).toBe(true);
    expect(Reflect.set(counterSizeMapModule.CounterSizeMap, "md", 0)).toBe(
      false
    );
    expect(counterSizeMapModule.CounterSizeMap.md).toBe(20);
  });

  it("has a shim for every published construction contract", () => {
    expect(publishedContractDirs()).toEqual(
      contracts.map(c => c.component).sort()
    );
    for (const { component } of contracts) {
      expect(
        fs.existsSync(path.join(srcDir, "classes", `${component}.ts`))
      ).toBe(true);
    }
  });

  it("registers each class-only contract without publishing construction", () => {
    for (const { component, classes, shim } of classOnlyContracts) {
      expect(publishedContractDirs()).not.toContain(component);
      expect(
        fs.existsSync(path.join(srcDir, "classes", `${component}.ts`))
      ).toBe(true);
      expect(Object.keys(shim)).toEqual(Object.keys(classes));
    }
  });

  describe.each(contracts)(
    "$component construction",
    ({ construction, shim }) => {
      it("re-exports every published construction value", () => {
        const published = Object.keys(construction).filter(
          name => !name.endsWith("OwnClasses")
        );
        expect(published.length).toBeGreaterThan(0);
        expect(Object.keys(shim)).toEqual(expect.arrayContaining(published));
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
    }
  );

  describe.each(allClassContracts)(
    "$component classes",
    ({ classes, shim }) => {
      it("re-exports every classes value", () => {
        expect(Object.keys(shim)).toEqual(
          expect.arrayContaining(Object.keys(classes))
        );
      });

      it("re-exports no React component", () => {
        for (const value of Object.values(shim)) {
          expect(typeof value === "function" && "$$typeof" in value).toBe(
            false
          );
          expect(value).not.toHaveProperty("$$typeof");
        }
      });

      /**
       * A class contract is selector-safe only when every leaf is exactly one
       * class name. A callable leaf is a construction slot and must not be
       * published as a `*Classes` value.
       */
      it("exposes only single class names in its *Classes object", () => {
        const invalidLeaves: string[] = [];
        const walk = (value: unknown, path: string): void => {
          if (typeof value === "string") {
            if (value.trim().split(/\s+/).length > 1) {
              invalidLeaves.push(`${path} is multi-class: "${value}"`);
            }
            return;
          }
          if (typeof value === "object" && value !== null) {
            for (const [key, child] of Object.entries(value)) {
              walk(child, `${path}.${key}`);
            }
            return;
          }
          invalidLeaves.push(`${path} is ${typeof value}`);
        };
        // Every object-valued export, not just the first: picking one would
        // silently check the wrong object if a module ever gained a second, and
        // check nothing at all if it lost its only one.
        const objectExports = Object.entries(classes).filter(
          ([, value]) => typeof value === "object" && value !== null
        );
        expect(objectExports.length).toBeGreaterThan(0);
        for (const [name, value] of objectExports) walk(value, name);
        expect(invalidLeaves).toEqual([]);
      });
    }
  );

  it("the barrel re-exports every shim value", () => {
    for (const { shim } of allClassContracts) {
      expect(Object.keys(barrel)).toEqual(
        expect.arrayContaining(Object.keys(shim))
      );
    }
  });
});
