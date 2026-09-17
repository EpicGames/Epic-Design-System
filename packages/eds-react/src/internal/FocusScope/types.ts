export type BaseNode = HTMLElement;
export type Node = {
  /** The node in the group. */
  node: BaseNode;
};
export type Parent = {
  /** The parent node of the tabbables nodes (the parent node equals the node). */
  parent: BaseNode | null;
};
export type BaseName = string;
export type Name = {
  /** The group name. */
  name: BaseName;
};
export type Names = {
  /** The names of all the groups. */
  names: BaseName[];
};
export type BaseTabbables = BaseNode[];
export type Tabbables = {
  /** The tabbables nodes inside the node. */
  tabbables: BaseTabbables;
};
export type BaseIndex = number;
export type Index = {
  /** The index of the node. */
  index: BaseIndex;
};
export type SortIndex = {
  /** The group sort index of the node. */
  index: BaseIndex;
};
export type Sort = {
  /**
   * The sort determines how the nodes will be sorted.
   * If the sort is "document", the nodes will be sorted by position in DOM.
   * If the sort is "index", the nodes will be sorted by the sort index provided in the group.
   * */
  sort: "document" | "index";
};
export type OutOfBoundsCallbackArgs = First & Last & Loop;
export type BaseOutOfBoundsCallback = (args: OutOfBoundsCallbackArgs) => void;
export type OutOfBoundsCallback = {
  /**
   * The out of bounds event callback.
   * It calls if the focus tries to go outside the first and last group node.
   * */
  onOutOfBounds: BaseOutOfBoundsCallback;
};

export type Skip = {
  /** Whether the node is skipped from the traverse. */
  skip: boolean;
};
export type Ignore = {
  /** Whether the node is ignored as the tabbable node. */
  ignore: boolean;
};
export type Click = {
  /** Whether the node focus event is triggered by click */
  click: boolean;
};
export type Loop = {
  /** Whether the focus of the group is looped. */
  loop: boolean;
};
export type Suppressed = {
  /** Whether the tabbable nodes inside the node are not tabbable. */
  suppressed: boolean;
};
export type First = {
  /** Whether the node or tabbable node within the node is the first node within the group. */
  first: boolean;
};
export type Last = {
  /** Whether the node or tabbable node within the node is the last node within the group. */
  last: boolean;
};
export type BaseActive = boolean;
export type InitialActive = {
  /** Whether the `active` and `activeIn` state is set. */
  initialActive: BaseActive;
};
export type Active = {
  /** Whether the node is active (the last focused node within the group). */
  active: BaseActive;
};
export type ActiveIn = {
  /** Whether the node or tabbable node within the node is active (the last focused node within the group). */
  activeIn: BaseActive;
};
export type Tabbable<T extends "first" = never> = {
  tabbable: boolean | T;
};
export type BaseFocused = boolean;
export type Focused = {
  /** Whether the node has focus. */
  focused: BaseFocused;
};
export type FocusedIn = {
  /** Whether the node or tabbable node within the node has focus. */
  focusedIn: BaseFocused;
};

export type UnorderedItem = Name &
  Loop &
  Suppressed &
  Node &
  Parent &
  Partial<Index>;
export type Item = UnorderedItem & First & Last;

export type CacheItem = Name &
  Skip &
  Loop &
  Suppressed &
  Node &
  Tabbables &
  Partial<SortIndex>;
export type CacheItemMap = Record<BaseName, CacheItem>;

export type BaseCache = Map<BaseNode, CacheItemMap>;
export type Cache = {
  /** The cache map to store the nodes. */
  cache: BaseCache;
};

export type OptionsGroup = Name & Partial<Loop> & Partial<SortIndex>;
export type Groups = {
  /** The options for each group. */
  groups: OptionsGroup[];
};
export type Options = Partial<Skip> &
  Partial<Ignore> &
  Partial<Click> &
  Partial<InitialActive> &
  Partial<Suppressed> &
  Partial<Index> &
  Groups;
