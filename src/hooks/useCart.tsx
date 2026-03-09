import React, { createContext, useContext, useState } from "react";
const CartContext = createContext<any>({});
export function CartProvider({ children }: { children: React.ReactNode }) {
  return <CartContext.Provider value={{}}>{children}</CartContext.Provider>;
}
export function useCart() { return useContext(CartContext); }
