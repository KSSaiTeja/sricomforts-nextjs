"use client";

import { createContext, useContext, type ReactNode } from "react";

import { staticSiteChrome } from "@/cms/mapSiteChrome";
import type { SiteChromeData } from "@/cms/types";

const CmsSiteContext = createContext<SiteChromeData>(staticSiteChrome());

export function CmsSiteProvider({
  value,
  children,
}: {
  value: SiteChromeData;
  children: ReactNode;
}) {
  return (
    <CmsSiteContext.Provider value={value}>{children}</CmsSiteContext.Provider>
  );
}

export function useCmsSite(): SiteChromeData {
  return useContext(CmsSiteContext);
}
