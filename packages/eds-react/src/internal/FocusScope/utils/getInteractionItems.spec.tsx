import React from "react";
import { render, screen } from "@testing-library/react";
import type {
  BaseName,
  CacheItem,
  UnorderedItem,
  BaseCache,
  Cache,
} from "../types";
import { FOCUS_SCOPE_ATTRIBUTE } from "../consts";
import { getTabbables } from "./getTabbables";
import { getInteractionItems } from "./getInteractionItems";

const name: BaseName = "list";

const harness = {
  get scope() {
    return screen.getByTestId("scope");
  },
  get items() {
    return screen.getAllByTestId("item");
  },
};

type GetCacheReturnValue = Cache & {
  cacheItems: CacheItem[];
  items: UnorderedItem[];
};

const getCache = (): GetCacheReturnValue => {
  render(
    <ul {...{ [FOCUS_SCOPE_ATTRIBUTE]: "" }} data-testid="scope">
      <li data-testid="item">
        <button type="button">I am a button!</button>
        <a href="/">I am a link!</a>
      </li>
      <li data-testid="item">I am a list item</li>
      <li data-testid="item" data-skip>
        I am a skippable list item
      </li>
      <li data-testid="item" data-name="another-list">
        I am a list item with another name
      </li>
    </ul>
  );

  const cacheItems = harness.items.map<CacheItem>((node, index) => ({
    name: node.dataset.name || name,
    skip: "skip" in node.dataset,
    loop: false,
    suppressed: false,
    index: harness.items.length - index - 1,
    node,
    tabbables: getTabbables(node, harness.scope),
  }));
  const items = cacheItems.map<UnorderedItem>(
    ({ skip: _, tabbables: __, ...item }) => ({
      ...item,
      parent: null,
    })
  );

  const cache: BaseCache = new Map(
    cacheItems.map(cacheItem => [
      cacheItem.node,
      { [cacheItem.name]: cacheItem },
    ])
  );

  return {
    cache,
    cacheItems,
    items,
  };
};

describe("<FocusScope />: getInteractionItems", () => {
  it("gets items by name", () => {
    const { cache, items } = getCache();

    expect(getInteractionItems({ cache, name: "wrong-list" })).toEqual([]);
    expect(getInteractionItems({ cache, name })).toEqual([
      { ...items[0], first: true, last: false },
      { ...items[1], first: false, last: true },
    ]);
    expect(getInteractionItems({ cache, name: "another-list" })).toEqual([
      { ...items[3], first: true, last: true },
    ]);
  });

  it("gets tabbable items", () => {
    const { cache, cacheItems, items } = getCache();

    expect(getInteractionItems({ cache, name, tabbable: true })).toEqual([
      // Tabbable items create their own order subset.
      {
        ...items[0],
        node: cacheItems[0].tabbables[0],
        parent: cacheItems[0].node,
        first: true,
        last: false,
      },
      {
        ...items[0],
        node: cacheItems[0].tabbables[1],
        parent: cacheItems[0].node,
        first: false,
        last: true,
      },
      { ...items[1], first: false, last: true },
    ]);
  });

  it("sorts items", () => {
    const { cache, items } = getCache();

    expect(getInteractionItems({ cache, name, sort: "document" })).toEqual([
      {
        ...items[0],
        first: true,
        last: false,
      },
      { ...items[1], first: false, last: true },
    ]);
    expect(getInteractionItems({ cache, name, sort: "index" })).toEqual([
      {
        ...items[1],
        first: true,
        last: false,
      },
      { ...items[0], first: false, last: true },
    ]);
  });
});
