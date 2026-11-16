"use client";

import React from "react";

export const CharacterCountContext = React.createContext({
  characterCount: 0,
  characterLimit: undefined as number | undefined,
  screenReaderCount: 0,
});
