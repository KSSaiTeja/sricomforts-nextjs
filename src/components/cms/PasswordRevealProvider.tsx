"use client";

import React, { useEffect } from "react";

/**
 * Show/hide control for Payload password inputs.
 * Positions the eye inside the input on the right.
 */
export function PasswordRevealProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const enhance = (input: HTMLInputElement) => {
      if (input.dataset.scEye === "1") return;
      input.dataset.scEye = "1";

      // Prefer wrapping the input itself so the eye sits inside the field box
      const host = input.parentElement as HTMLElement | null;
      if (!host) return;

      if (getComputedStyle(host).position === "static") {
        host.style.position = "relative";
      }

      input.style.paddingRight = "2.75rem";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "sc-password-toggle";
      button.setAttribute("aria-label", "Show password");
      button.setAttribute("aria-pressed", "false");
      button.innerHTML = eyeSvg(false);

      button.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        button.setAttribute("aria-pressed", show ? "true" : "false");
        button.setAttribute(
          "aria-label",
          show ? "Hide password" : "Show password",
        );
        button.innerHTML = eyeSvg(show);
      });

      host.appendChild(button);
    };

    const scan = () => {
      document
        .querySelectorAll<HTMLInputElement>(
          'input[type="password"]:not([data-sc-eye="1"])',
        )
        .forEach(enhance);
    };

    scan();
    const observer = new MutationObserver(scan);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return children;
}

function eyeSvg(visible: boolean) {
  if (visible) {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 3l18 18M10.6 10.7a2 2 0 002.8 2.8M9.9 5.1A10.5 10.5 0 0121 12c-.6 1.1-1.4 2.1-2.3 3M6.1 6.2C4.7 7.5 3.6 9.1 3 12c1.5 4.5 5.5 7.5 9 7.5 1.4 0 2.8-.4 4.1-1.1" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.75"/></svg>`;
}

export default PasswordRevealProvider;
