import { fitAndPosition, type FitMode } from "@/lib/canvas/fitImage";

/** Steady batches — avoids saturating CPU/network while scrolling. */
const BATCH_SIZE = 16;
const BATCH_DELAY_MS = 20;
const MAX_FRAME_FALLBACK = 4;

let scrollActive = false;
let scrollIdleTimer: ReturnType<typeof setTimeout> | null = null;
let loadListenersAttached = false;

function markUserScrolling() {
  scrollActive = true;
  if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
  scrollIdleTimer = setTimeout(() => {
    scrollActive = false;
    scrollIdleTimer = null;
  }, 180);
}

function attachScrollListeners() {
  if (loadListenersAttached || typeof window === "undefined") return;
  loadListenersAttached = true;
  window.addEventListener("wheel", markUserScrolling, { passive: true });
  window.addEventListener("touchmove", markUserScrolling, { passive: true });
}

type FitPosition = { top: number; left: number };

type CreateVideoSequenceOptions = {
  frames: string[];
  fitPosition?: FitPosition;
  fitMode?: FitMode;
  lazyLoad?: boolean;
  onLoad?: (ratio: number) => void;
};

export type VideoSequenceController = {
  canvas: HTMLCanvasElement;
  setProgress: (value: number) => void;
  setFitPosition: (value: FitPosition) => void;
  onUpdate: (force?: boolean) => void;
  resize: () => void;
  requestLoad: () => void;
  pauseLoad: () => void;
  attach: (container: HTMLElement) => void;
  detach: () => void;
};

type SharedState = {
  frames: string[];
  worker: Worker;
  bitmapCache: Map<string, ImageBitmap>;
  loadStarted: boolean;
  ready: boolean;
  refCount: number;
  onLoad?: (ratio: number) => void;
  loadListeners: Set<(ratio: number) => void>;
  paused: boolean;
  pump?: () => void;
};

const sharedByKey = new Map<string, SharedState>();

function countDecoded(state: SharedState) {
  let count = 0;
  for (const url of state.frames) {
    if (state.bitmapCache.has(url)) count += 1;
  }
  return count;
}

function notifyLoadProgress(state: SharedState) {
  const ratio = countDecoded(state) / state.frames.length;
  state.onLoad?.(ratio);
  for (const listener of state.loadListeners) {
    listener(ratio);
  }
}

function getOrCreateSharedState(
  framesKey: string,
  frames: string[],
  onLoad?: (ratio: number) => void,
): SharedState {
  const existing = sharedByKey.get(framesKey);
  if (existing) {
    existing.refCount += 1;
    if (onLoad) existing.onLoad = onLoad;
    return existing;
  }

  const worker = new Worker(
    new URL("../../workers/video-sequence.worker.ts", import.meta.url),
  );

  const state: SharedState = {
    frames,
    worker,
    bitmapCache: new Map(),
    loadStarted: false,
    ready: false,
    refCount: 1,
    onLoad,
    loadListeners: new Set(),
    paused: false,
  };

  worker.addEventListener("message", (event: MessageEvent) => {
    if (event.data.type !== "bitmaps") return;

    const { items } = event.data.payload as {
      items: { frame: string; bitmap: ImageBitmap }[];
    };

    for (const { frame, bitmap } of items) {
      if (state.bitmapCache.has(frame)) {
        bitmap.close();
        continue;
      }
      state.bitmapCache.set(frame, bitmap);
    }

    state.ready = true;
    notifyLoadProgress(state);
  });

  worker.postMessage({ type: "frames", payload: { frames: [frames[0]!] } });
  sharedByKey.set(framesKey, state);
  return state;
}

function requestSharedLoad(state: SharedState) {
  if (state.loadStarted || state.frames.length === 0) return;
  state.loadStarted = true;
  attachScrollListeners();

  const remaining = state.frames.slice(1);

  const sendNext = () => {
    if (remaining.length === 0) return;
    if (state.paused) return;
    const batch = remaining.splice(0, BATCH_SIZE);
    state.worker.postMessage({ type: "frames", payload: { frames: batch } });
    if (remaining.length > 0) {
      setTimeout(sendNext, BATCH_DELAY_MS);
    }
  };

  state.pump = sendNext;
  sendNext();
}

function releaseSharedState(framesKey: string) {
  const state = sharedByKey.get(framesKey);
  if (!state) return;

  state.refCount = Math.max(0, state.refCount - 1);
  if (state.refCount > 0) return;

  for (const bitmap of state.bitmapCache.values()) {
    bitmap.close();
  }
  state.worker.terminate();
  sharedByKey.delete(framesKey);
}

function resolveBitmap(state: SharedState, targetIndex: number) {
  const exact = state.bitmapCache.get(state.frames[targetIndex]!);
  if (exact) return exact;

  // Search backward first (prefer prior rendered motion), then forward
  for (let offset = 1; offset < state.frames.length; offset += 1) {
    const backwardIndex = targetIndex - offset;
    if (backwardIndex >= 0) {
      const backward = state.bitmapCache.get(state.frames[backwardIndex]!);
      if (backward) return backward;
    }

    const forwardIndex = targetIndex + offset;
    if (forwardIndex < state.frames.length) {
      const forward = state.bitmapCache.get(state.frames[forwardIndex]!);
      if (forward) return forward;
    }
  }

  return null;
}

export function preloadVideoSequence(frames: string[]) {
  if (frames.length === 0) return;
  const framesKey = frames.join("|");
  const state = getOrCreateSharedState(framesKey, frames);
  requestSharedLoad(state);
}

export function getHeroFrameLoadRatio(frames: string[]) {
  if (frames.length === 0) return 1;
  const state = sharedByKey.get(frames.join("|"));
  if (!state) return 0;
  return countDecoded(state) / state.frames.length;
}

/** Wait until enough frames for smooth hero scrubbing (during preloader). */
export function waitForHeroFrames(
  frames: string[],
  threshold = 0.45,
  timeoutMs = 8_000,
) {
  return new Promise<void>((resolve) => {
    const framesKey = frames.join("|");
    const started = performance.now();

    const finish = () => resolve();

    const check = () => {
      if (getHeroFrameLoadRatio(frames) >= threshold) {
        finish();
        return;
      }
      if (performance.now() - started >= timeoutMs) {
        finish();
        return;
      }
      requestAnimationFrame(check);
    };

    preloadVideoSequence(frames);

    const state = sharedByKey.get(framesKey);
    if (state) {
      const listener = (ratio: number) => {
        if (ratio >= threshold) {
          state.loadListeners.delete(listener);
          finish();
        }
      };
      state.loadListeners.add(listener);
    }

    check();
  });
}

export function createVideoSequence({
  frames,
  fitPosition = { top: 50, left: 50 },
  fitMode = "cover",
  lazyLoad = false,
  onLoad,
}: CreateVideoSequenceOptions): VideoSequenceController {
  const framesKey = frames.join("|");
  const state = getOrCreateSharedState(framesKey, frames, onLoad);

  if (!lazyLoad) {
    requestSharedLoad(state);
  }

  let progress = 0;
  let fit = fitPosition;
  let lastDrawnIndex = -1;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  const onUpdate = (force = false) => {
    if (!state.ready || state.frames.length === 0) return;

    const clamped = Math.min(1, Math.max(0, progress));
    const targetIndex = Math.floor(clamped * (state.frames.length - 1));
    const bitmap = resolveBitmap(state, targetIndex);

    if (!bitmap) return;
    if (lastDrawnIndex === targetIndex && !force) return;
    lastDrawnIndex = targetIndex;

    const parent = canvas.parentElement;
    const displayWidth = parent?.clientWidth || canvas.clientWidth || canvas.offsetWidth;
    const displayHeight = parent?.clientHeight || canvas.clientHeight || canvas.offsetHeight;
    if (displayWidth === 0 || displayHeight === 0) return;

    const fitted = fitAndPosition(
      { width: displayWidth, height: displayHeight },
      { width: bitmap.width, height: bitmap.height },
      fitMode,
      `${fit.left}%`,
      `${fit.top}%`,
    );

    ctx.clearRect(0, 0, displayWidth, displayHeight);
    ctx.drawImage(bitmap, fitted.x, fitted.y, fitted.width, fitted.height);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const parent = canvas.parentElement;
    const displayWidth = parent?.clientWidth || canvas.clientWidth || canvas.offsetWidth;
    const displayHeight = parent?.clientHeight || canvas.clientHeight || canvas.offsetHeight;

    if (displayWidth === 0 || displayHeight === 0) return;

    const targetWidth = Math.round(displayWidth * dpr);
    const targetHeight = Math.round(displayHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      canvas.style.width = "100%";
      canvas.style.height = "100%";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      lastDrawnIndex = -1;
    }

    onUpdate(true);
  };

  return {
    canvas,
    setProgress: (value: number) => {
      progress = value;
    },
    setFitPosition: (value: FitPosition) => {
      fit = value;
    },
    onUpdate,
    resize,
    requestLoad: () => {
      state.paused = false;
      requestSharedLoad(state);
      state.pump?.();
    },
    pauseLoad: () => {
      state.paused = true;
    },
    attach: (nextContainer: HTMLElement) => {
      if (!nextContainer.contains(canvas)) {
        nextContainer.appendChild(canvas);
      }
      resize();
    },
    detach: () => {
      canvas.remove();
      releaseSharedState(framesKey);
    },
  };
}
