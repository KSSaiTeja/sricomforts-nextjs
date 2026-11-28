"use client";

import React, { useEffect } from "react";

/**
 * Belt-and-suspenders with admin.theme: 'light'.
 * Clears any saved dark/auto preference and locks the document to light.
 */
export function ForceLightTheme({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const apply = () => {
      document.documentElement.setAttribute("data-theme", "light");
      document.documentElement.style.colorScheme = "light";

      // Clear Payload theme cookies that may still force dark from earlier sessions
      document.cookie
        .split("; ")
        .filter((row) => row.includes("-theme="))
        .forEach((row) => {
          const key = row.split("=")[0];
          document.cookie = `${key}=light; path=/; max-age=${60 * 60 * 24 * 365}`;
        });
    };

    apply();
    const observer = new MutationObserver(() => {
      if (document.documentElement.getAttribute("data-theme") !== "light") {
        apply();
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return children;
}

export default ForceLightTheme;
