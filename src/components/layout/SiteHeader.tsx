"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import {
  WEB_SERVICE_NAV_ITEMS,
  WEB_SERVICE_SECTIONS,
  useWebServiceScroll,
} from "@/components/web-service/WebServiceMagneticScroller";
import { siteConfig } from "@/content/site";

export function SiteHeader() {
  const { activeIndex, isHome, goToSection } = useWebServiceScroll();

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navShellRef = useRef<HTMLElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  const showGlider =
    hoveredIndex !== null || activeIndex < WEB_SERVICE_NAV_ITEMS.length;
  const clampedPillIndex =
    hoveredIndex !== null
      ? hoveredIndex
      : activeIndex < WEB_SERVICE_NAV_ITEMS.length
        ? activeIndex
        : WEB_SERVICE_NAV_ITEMS.length - 1;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavShellPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const shell = navShellRef.current;
    if (!shell || e.pointerType !== "mouse") return;
    const rect = shell.getBoundingClientRect();
    shell.style.setProperty("--nav-mx", `${(e.clientX - rect.left).toFixed(0)}px`);
    shell.style.setProperty("--nav-my", `${(e.clientY - rect.top).toFixed(0)}px`);
    shell.style.setProperty("--nav-glow", "1");
  };

  const handleNavShellPointerLeave = () => {
    navShellRef.current?.style.setProperty("--nav-glow", "0");
  };

  const handleMagneticMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx =
      ((e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1)) * 6;
    const dy =
      ((e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1)) * 4;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMagneticLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionIndex: number,
    sectionId: string
  ) => {
    setMenuOpen(false);
    if (!isHome) return;
    e.preventDefault();
    goToSection(sectionIndex);
    window.history.replaceState(null, "", `/web-service/#${sectionId}`);
  };

  return (
    <header
      data-ws-navbar=""
      className="pointer-events-none fixed top-2.5 right-0 left-0 z-50 px-3 sm:top-3.5 sm:px-6 lg:px-8 xl:px-10"
    >
      <div
        data-ws-navbar-row=""
        className="mx-auto flex h-12 max-w-[1480px] items-center justify-between gap-3 sm:h-14"
      >
        {/* Left Island: Standalone Circular Avatar / Brand Icon (No Name Text) */}
        <Link
          href="/web-service/#intro"
          onClick={(e) => handleSectionClick(e, 0, "intro")}
          onPointerMove={handleMagneticMove}
          onPointerLeave={handleMagneticLeave}
          aria-label="Trang đầu"
          data-ws-nav-avatar-btn=""
          className="lg-btn lg-btn-light lg-refract pointer-events-auto relative z-10 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full p-0.5 sm:h-10 sm:w-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.navIconSrc}
            alt="Icon"
            data-ws-nav-avatar=""
            className="h-full w-full rounded-full object-cover object-[50%_20%]"
          />
        </Link>

        {/* Center Island: Glass Capsule ONLY Around the 3 Nav Buttons */}
        <nav
          ref={navShellRef}
          aria-label="Điều hướng chính"
          onPointerMove={handleNavShellPointerMove}
          onPointerLeave={handleNavShellPointerLeave}
          onMouseLeave={() => setHoveredIndex(null)}
          style={
            {
              "--n": WEB_SERVICE_NAV_ITEMS.length,
              "--i": clampedPillIndex,
              "--glider-opacity": showGlider ? 1 : 0,
            } as CSSProperties
          }
          className="lg-nav lg-refract pointer-events-auto relative z-10 hidden grid-cols-3 items-center gap-1 rounded-full p-[3px] md:grid"
        >
          <div
            aria-hidden="true"
            data-ws-nav-glider=""
            data-pill-index={showGlider ? clampedPillIndex : -1}
            className="ws-nav-glider"
          />
          {WEB_SERVICE_NAV_ITEMS.map((item) => {
            const active = activeIndex === item.index;
            const highlighted = showGlider && clampedPillIndex === item.index;
            return (
              <Link
                key={item.id}
                href={`/web-service/#${item.id}`}
                onClick={(e) => handleSectionClick(e, item.index, item.id)}
                onMouseEnter={() => setHoveredIndex(item.index)}
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                aria-current={active ? "page" : undefined}
                className={`relative z-10 inline-flex min-h-9 min-w-[104px] items-center justify-center rounded-full px-4 py-1.5 text-center text-xs font-semibold tracking-tight transition-colors duration-150 lg:text-[13px] ${
                  highlighted
                    ? "text-accent"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Island: Standalone Flat Solid Cobalt Contact Button + Mobile Menu Toggle */}
        <div className="pointer-events-auto relative z-10 flex shrink-0 items-center gap-2">
          <Link
            href="/web-service/#contact"
            onClick={(e) => handleSectionClick(e, 3, "contact")}
            onPointerMove={handleMagneticMove}
            onPointerLeave={handleMagneticLeave}
            data-ws-nav-contact=""
            aria-current={activeIndex === 3 ? "page" : undefined}
            className="lg-btn lg-btn-dark hidden min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-tight sm:inline-flex sm:min-h-10 sm:px-5 sm:py-2 lg:text-[13px]"
          >
            <span>Liên hệ</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.5 8H12.5M12.5 8L8.75 4.25M12.5 8L8.75 11.75"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="ws-mobile-glass-drawer"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu điều hướng"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg-btn lg-btn-light lg-refract inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold md:hidden"
          >
            <span>{menuOpen ? "Đóng" : "Menu"}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  d="M4 4L12 12M12 4L4 12"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2.5 5H13.5M2.5 8H13.5M2.5 11H13.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Clear Glass Drawer */}
      {menuOpen && (
        <div
          id="ws-mobile-glass-drawer"
          className="lg-nav lg-refract pointer-events-auto mx-auto mt-2 max-w-[1480px] rounded-3xl p-4 md:hidden"
        >
          <nav aria-label="Menu di động" className="space-y-1.5">
            {WEB_SERVICE_SECTIONS.map((item) => {
              const active = activeIndex === item.index;
              return (
                <Link
                  key={item.id}
                  href={`/web-service/#${item.id}`}
                  onClick={(e) => handleSectionClick(e, item.index, item.id)}
                  className={`flex min-h-11 items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-white/50 text-accent"
                      : "text-ink-muted hover:bg-white/35 hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ink-subtle">
                    0{item.index + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-slate-900/10 pt-3">
            <Link
              href="/web-service/#contact"
              onClick={(e) => handleSectionClick(e, 3, "contact")}
              className="lg-btn lg-btn-dark flex min-h-11 w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold"
            >
              Liên hệ ngay
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
