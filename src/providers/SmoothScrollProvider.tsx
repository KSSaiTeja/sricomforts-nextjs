"use client";

import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { breakpoints } from "@/hooks/useMediaQuery";
import { registerGsap } from "@/lib/gsap/register";

type SmoothScrollContextValue = {
  lenis: Lenis | null;
  /** True once the scroll system has decided Lenis vs native. */
  ready: boolean;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  ready: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

type SmoothScrollProviderProps = {
  children: ReactNode;
  enabled?: boolean;
};

export function SmoothScrollProvider({
  children,
  enabled = true,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const enabledRef = useRef(enabled);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    enabledRef.current = enabled;
    const instance = lenisRef.current;
    if (!instance) return;

    if (enabled) {
      instance.start();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    } else {
      instance.stop();
    }
  }, [enabled]);

  useEffect(() => {
    registerGsap();

    const desktop = window.matchMedia(`(min-width: ${breakpoints.lg}px)`);
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const touch = window.matchMedia("(any-pointer: coarse)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const queries = [desktop, finePointer, touch, reducedMotion];
    let refreshFrame = 0;

    const refresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const ticker = (time: number) => lenisRef.current?.raf(time * 1000);

    const destroyLenis = () => {
      gsap.ticker.remove(ticker);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };

    const syncForViewport = () => {
      const shouldUseLenis =
        desktop.matches && finePointer.matches && !touch.matches && !reducedMotion.matches;
      if (shouldUseLenis === Boolean(lenisRef.current)) return;

      if (shouldUseLenis) {
        const instance = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          autoRaf: false,
          syncTouch: false,
        });

        // Lenis scrolls the native viewport, so ScrollTrigger can use it in either mode.
        instance.on("scroll", ScrollTrigger.update);
        lenisRef.current = instance;
        if (!enabledRef.current) instance.stop();
        gsap.ticker.add(ticker);
      } else {
        destroyLenis();
      }

      setLenis(lenisRef.current);
      refresh();
    };

    syncForViewport();
    if (!lenisRef.current) {
      setLenis(null);
      refresh();
    }
    setReady(true);
    queries.forEach((query) => query.addEventListener("change", syncForViewport));

    return () => {
      queries.forEach((query) => query.removeEventListener("change", syncForViewport));
      cancelAnimationFrame(refreshFrame);
      destroyLenis();
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ lenis, ready }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
