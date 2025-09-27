import React, { createContext } from "react";
import type { Product } from "../App";

export interface AppContextType {
  productItems: Product[];
  shopItems: Product[];
  CartItem: Product[];
  addToCart: (product: Product) => void;
  decreaseQty: (product: Product) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
