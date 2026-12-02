"use client";

import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

gsap.registerPlugin(ScrollToPlugin);

export const WEB_SERVICE_NAV_ITEMS = [
  { index: 0, id: "intro", label: "Giới thiệu" },
  { index: 1, id: "products", label: "Sản phẩm" },
  { index: 2, id: "pricing", label: "Bảng giá" },
] as const;

export const WEB_SERVICE_SECTIONS = [
  ...WEB_SERVICE_NAV_ITEMS,
  { index: 3, id: "contact", label: "Liên hệ" },
] as const;

interface WebServiceScrollContextValue {
  activeIndex: number;
  isHome: boolean;
  goToSection: (index: number) => void;
}

const WebServiceScrollContext =
  createContext<WebServiceScrollContextValue | null>(null);

export function useWebServiceScroll(): WebServiceScrollContextValue {
  const ctx = useContext(WebServiceScrollContext);
  if (!ctx) {
    throw new Error(
      "useWebServiceScroll must be used inside <WebServiceMagneticScroller>."
    );
  }
  return ctx;
}

const COOLDOWN_MS = 500;
const SECTION_COUNT = WEB_SERVICE_SECTIONS.length;

function shouldYieldToTallSection(
  activeIndex: number,
  direction: 1 | -1
): boolean {
  const currentEl = document.querySelector<HTMLElement>(
    `[data-ws-snap-section="${activeIndex}"]`
  );
  if (!currentEl) return false;
  const rect = currentEl.getBoundingClientRect();
  const vh = window.innerHeight || 900;

  if (direction === 1) {
    return rect.bottom > vh + 8;
  }
  return rect.top < -8;
}

export function WebServiceMagneticScroller({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isHome =
    pathname === "/web-service" || pathname === "/web-service/";

  const [activeIndex, setActiveIndex] = useState(0);

  const activeRef = useRef(0);
  const cooldownUntilRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchHandledRef = useRef(false);
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);

  const goToSection = useCallback(
    (targetIndex: number, bypassCooldown = false) => {
      if (!isHome) return;
      const clamped = Math.max(0, Math.min(SECTION_COUNT - 1, targetIndex));
      const now = performance.now();

      if (!bypassCooldown && now < cooldownUntilRef.current) {
        return;
      }

      const targetEl = document.querySelector<HTMLElement>(
        `[data-ws-snap-section="${clamped}"]`
      );
      if (!targetEl) return;

      cooldownUntilRef.current = now + COOLDOWN_MS;
      activeRef.current = clamped;
      setActiveIndex(clamped);

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      activeTweenRef.current?.kill();

      if (reduced) {
        window.scrollTo({ top: targetEl.offsetTop, behavior: "auto" });
        isAnimatingRef.current = false;
        return;
      }

      isAnimatingRef.current = true;
      activeTweenRef.current = gsap.to(window, {
        scrollTo: { y: targetEl.offsetTop, autoKill: false },
        duration: 0.56,
        ease: "power3.out",
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });
    },
    [isHome]
  );

  // Sync initial URL hash (#products / #pricing) on landing on /web-service/
  useEffect(() => {
    if (!isHome) return;
    const hash = window.location.hash.replace(/^#/, "");
    const matchIdx = WEB_SERVICE_SECTIONS.findIndex((s) => s.id === hash);
    if (matchIdx > 0) {
      const targetEl = document.querySelector<HTMLElement>(
        `[data-ws-snap-section="${matchIdx}"]`
      );
      if (targetEl) {
        activeRef.current = matchIdx;
        const rafId = window.requestAnimationFrame(() => {
          setActiveIndex(matchIdx);
          window.scrollTo({ top: targetEl.offsetTop, behavior: "auto" });
        });
        return () => window.cancelAnimationFrame(rafId);
      }
    } else {
      activeRef.current = 0;
      const rafId = window.requestAnimationFrame(() => setActiveIndex(0));
      return () => window.cancelAnimationFrame(rafId);
    }
  }, [isHome]);

  // Keep active section aligned on viewport resize (home only)
  useEffect(() => {
    if (!isHome) return;
    const onResize = () => {
      const currentEl = document.querySelector<HTMLElement>(
        `[data-ws-snap-section="${activeRef.current}"]`
      );
      if (currentEl) {
        window.scrollTo({ top: currentEl.offsetTop, behavior: "auto" });
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isHome]);

  // Magnetic wheel, vertical swipe & keyboard controller (matching `/` 0.5s cooldown)
  useEffect(() => {
    if (!isHome) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 3) return;
      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;

      if (shouldYieldToTallSection(activeRef.current, dir)) {
        return;
      }

      e.preventDefault();

      const now = performance.now();
      if (now < cooldownUntilRef.current || isAnimatingRef.current) {
        return;
      }

      const next = activeRef.current + dir;
      if (next >= 0 && next < SECTION_COUNT) {
        goToSection(next);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
      touchStartXRef.current = e.touches[0].clientX;
      touchHandledRef.current = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (
        touchStartYRef.current === null ||
        touchStartXRef.current === null ||
        touchHandledRef.current
      ) {
        return;
      }
      const dy = touchStartYRef.current - e.touches[0].clientY;
      const dx = touchStartXRef.current - e.touches[0].clientX;

      // Preserve horizontal touch swipe for ProjectCarousel
      if (Math.abs(dy) < 20 || Math.abs(dy) < Math.abs(dx) * 1.15) return;

      const dir: 1 | -1 = dy > 0 ? 1 : -1;
      if (shouldYieldToTallSection(activeRef.current, dir)) {
        return;
      }

      if (e.cancelable) {
        e.preventDefault();
      }

      const now = performance.now();
      if (now < cooldownUntilRef.current || isAnimatingRef.current) {
        return;
      }

      touchHandledRef.current = true;
      const next = activeRef.current + dir;
      if (next >= 0 && next < SECTION_COUNT) {
        goToSection(next);
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      touchStartXRef.current = null;
      touchHandledRef.current = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        if (shouldYieldToTallSection(activeRef.current, 1)) return;
        e.preventDefault();
        goToSection(activeRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        if (shouldYieldToTallSection(activeRef.current, -1)) return;
        e.preventDefault();
        goToSection(activeRef.current - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goToSection(0, true);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSection(SECTION_COUNT - 1, true);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      activeTweenRef.current?.kill();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isHome, goToSection]);

  const resolvedIndex = !isHome
    ? pathname?.includes("/work")
      ? 1
      : pathname?.includes("/services")
        ? 2
        : 0
    : activeIndex;

  const value = useMemo<WebServiceScrollContextValue>(
    () => ({
      activeIndex: resolvedIndex,
      isHome,
      goToSection: (idx: number) => goToSection(idx, true),
    }),
    [resolvedIndex, isHome, goToSection]
  );

  return (
    <WebServiceScrollContext.Provider value={value}>
      {children}
    </WebServiceScrollContext.Provider>
  );
}
