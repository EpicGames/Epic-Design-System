"use client";

import { createContext, useContext } from "react";
import type { SizeVariant } from "./Menu.css";

export const MenuSizeContext = createContext<SizeVariant>("md");

export const useMenuSize = () => useContext(MenuSizeContext);
