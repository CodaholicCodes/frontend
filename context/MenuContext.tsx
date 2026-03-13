"use client"

import { createContext, useContext, useState } from "react";

type MenuContextType = {
  opType: string;
  subtype: string;
  setSubType: (t: string) => void;
  setOpType: (s: string) => void;
};

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {

  const [opType, setOpType] = useState("");
  const [subtype, setSubType] = useState("");

  return (
    <MenuContext.Provider
      value={{
        opType,
        subtype,
        setOpType,
        setSubType
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error("useMenu must be used inside MenuProvider");
  }
  return context;
};