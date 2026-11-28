"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { BrandText } from "@/components/brand/BrandText";
import { useHorizontalDragScroll } from "@/hooks/useHorizontalDragScroll";
import {
  testimonials as defaultTestimonials,
  testimonialsSection as defaultSection,
  type Testimonial,
  type TestimonialsSectionData,
} from "@/data/testimonials";
import styles from "./testimonials.module.css";

const AUTOPLAY_MS = 3800;
const CARD_GAP = 24;

type TestimonialsSectionProps = {
  items?: Testimonial[];
  section?: TestimonialsSectionData;
};

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" width="16" height="16">
      <path d="M10 1.5l2.35 5.3 5.75.52-4.35 3.78 1.3 5.6L10 13.9l-4.95 2.8 1.3-5.6L1.9 7.32l5.75-.52L10 1.5z" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className={styles.card}>
      <span className={styles.quoteMark} aria-hidden="true">
        &ldquo;
      </span>

      <div className={styles.cardHeader}>
        {item.badge ? (
          <span className={styles.badge}>{item.badge}</span>
        ) : (
          <span />
        )}
        <div
          className={styles.stars}
          aria-label={`${item.rating} out of 5 stars`}
        >
          {Array.from({ length: item.rating }, (_, star) => (
            <StarIcon key={star} />
          ))}
        </div>
      </div>

      <h3 className={styles.headline}>{item.headline}</h3>

      <blockquote className={styles.quote}>
        <p className={styles.body}>
          <BrandText>{item.body}</BrandText>
        </p>
      </blockquote>

      <footer className={styles.footer}>
        <div className={styles.author}>
          <cite className={styles.name}>{item.name}</cite>
          <span className={styles.meta}>
            {item.role} · {item.company}
          </span>
        </div>

        {item.documentUrl && (
          <a
            href={item.documentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.docLink}
            title={`View ${item.documentLabel ?? "testimonial document"}`}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span>{item.documentLabel ?? "Verified Letter"}</span>
          </a>
        )}
      </footer>
    </article>
  );
}

export function TestimonialsSection({
  items = defaultTestimonials,
  section: testimonialsSection = defaultSection,
}: TestimonialsSectionProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const reduceMotionRef = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  const count = items.length;

  // 3 copies for seamless infinite looping in both forward and backward directions
  const loopedItems = useMemo(
    () => (count ? Array.from({ length: 3 }, () => items).flat() : []),
    [items, count],
  );

  const getStep = useCallback(() => {
    const list = listRef.current;
    if (!list) return 380;
    const card = list.firstElementChild as HTMLElement | null;
    if (!card) return 380;
    const style = window.getComputedStyle(list);
    const gap = parseFloat(style.columnGap || style.gap) || CARD_GAP;
    return card.offsetWidth + gap;
  }, []);

  const normalizeScroll = useCallback(() => {
    const list = listRef.current;
    if (!list || !count) return;

    const step = getStep();
    const singleSetWidth = step * count;

    if (list.scrollLeft >= singleSetWidth * 2) {
      list.scrollLeft -= singleSetWidth;
    } else if (list.scrollLeft < singleSetWidth) {
      list.scrollLeft += singleSetWidth;
    }
  }, [getStep, count]);

  const scrollNext = useCallback(() => {
    const list = listRef.current;
    if (!list || !count) return;

    normalizeScroll();
    const step = getStep();
    list.scrollBy({ left: step, behavior: "smooth" });
  }, [getStep, count, normalizeScroll]);

  const scrollPrev = useCallback(() => {
    const list = listRef.current;
    if (!list || !count) return;

    normalizeScroll();
    const step = getStep();
    list.scrollBy({ left: -step, behavior: "smooth" });
  }, [getStep, count, normalizeScroll]);

  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const list = listRef.current;
      if (!list || !count) return;

      const step = getStep();
      const singleSetWidth = step * count;
      const targetScroll = singleSetWidth + targetIndex * step;

      list.scrollTo({ left: targetScroll, behavior: "smooth" });
      setActiveIndex(targetIndex);
    },
    [getStep, count],
  );

  const handleScroll = useCallback(() => {
    const list = listRef.current;
    if (!list || !count) return;

    const step = getStep();
    const currentCardIndex = Math.round(list.scrollLeft / step) % count;
    setActiveIndex(((currentCardIndex % count) + count) % count);

    // Debounce normalization until scroll movement completely settles
    if (scrollTimeoutRef.current !== null) {
      window.clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = window.setTimeout(() => {
      normalizeScroll();
    }, 160);
  }, [getStep, count, normalizeScroll]);

  // Hook up desktop drag scrolling
  useHorizontalDragScroll(listRef, {
    onIndexChange: (idx) => setActiveIndex(((idx % count) + count) % count),
  });

  // Listen to native scrollend event when available
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const onScrollEnd = () => {
      normalizeScroll();
    };

    list.addEventListener("scrollend", onScrollEnd);
    return () => {
      list.removeEventListener("scrollend", onScrollEnd);
    };
  }, [normalizeScroll]);

  // Initial scroll position to the middle set
  useEffect(() => {
    const list = listRef.current;
    if (!list || !count) return;

    const init = () => {
      const step = getStep();
      list.scrollLeft = step * count;
    };

    const timer = window.setTimeout(init, 50);
    return () => window.clearTimeout(timer);
  }, [getStep, count]);

  // Handle window resizing
  useEffect(() => {
    const onResize = () => {
      const list = listRef.current;
      if (!list || !count) return;
      const step = getStep();
      list.scrollLeft = step * count + activeIndex * step;
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [getStep, count, activeIndex]);

  // Check tab visibility
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Motion preference detection
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotionRef.current = media.matches;

    const onChange = () => {
      reduceMotionRef.current = media.matches;
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // Automatic scrolling every 3.8 seconds, pauses on hover / focus / hidden tab
  useEffect(() => {
    if (paused || !isTabVisible || reduceMotionRef.current || count < 2) return;

    const timer = window.setInterval(() => {
      scrollNext();
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [paused, isTabVisible, count, scrollNext]);

  // Clean up any pending debounce timer on unmount
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  if (!count) return null;

  return (
    <section
      className={styles.section}
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={`${styles.label} label label-5`}>
            {testimonialsSection.label}
          </p>
          <h2 id="testimonials-heading" className={`${styles.title} title-h2`}>
            {testimonialsSection.title}
          </h2>
          <p className={styles.subtitle}>
            <BrandText>{testimonialsSection.subtitle}</BrandText>
          </p>
        </header>

        <div className={styles.carouselWrapper}>
          <button
            type="button"
            className={`${styles.chevronBtn} ${styles.chevronBtnLeft}`}
            aria-label="Previous testimonial"
            onClick={scrollPrev}
          >
            <ChevronLeftIcon />
          </button>

          <div className={styles.viewport}>
            <ul
              ref={listRef}
              className={`${styles.track} no-scrollbar`}
              tabIndex={0}
              onScroll={handleScroll}
              role="region"
              aria-label="Testimonial cards"
            >
              {loopedItems.map((item, index) => (
                <li
                  key={`${item.id}-${index}`}
                  className={`${styles.slide}${index % count === activeIndex ? ` ${styles.slideActive}` : ""}`}
                >
                  <TestimonialCard item={item} />
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            className={`${styles.chevronBtn} ${styles.chevronBtnRight}`}
            aria-label="Next testimonial"
            onClick={scrollNext}
          >
            <ChevronRightIcon />
          </button>
        </div>

        <div className={styles.nav} aria-label="Testimonial pagination">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.dot}${index === activeIndex ? ` ${styles.dotActive}` : ""}`}
              aria-label={`Go to testimonial ${index + 1}: ${item.name}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => scrollToIndex(index)}
            />
          ))}
        </div>

        <div className={styles.cta}>
          <p className={styles.ctaPrompt}>{testimonialsSection.ctaPrompt}</p>
          <a className={styles.ctaButton} href={testimonialsSection.ctaHref}>
            {testimonialsSection.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
