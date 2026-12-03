"use client";

import { useState } from "react";

import {
  EmailAssetIcon,
  FacebookAssetIcon,
  InstagramAssetIcon,
  ZaloAssetIcon,
} from "@/components/game/AssetLinkIcons";
import { Container } from "@/components/layout/Container";
import { useWebServiceScroll } from "@/components/web-service/WebServiceMagneticScroller";
import { siteConfig } from "@/content/site";

/**
 * Stage 0 (`#intro`) — Full-Viewport Magnetic Intro:
 * Left: "Web DEVELOPER." | Center: Open 3D Glass Orb window | Right: Flat Solid + Clear Glass CTAs
 * Bottom-Left: 4 uniform clear-glass social icons (Facebook · Instagram · Zalo · Email)
 */
export function WebServiceIntro() {
  const { goToSection } = useWebServiceScroll();
  const [copiedKey, setCopiedKey] = useState<"zalo" | "email" | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCopy = async (
    kind: "zalo" | "email",
    label: string,
    value: string
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(kind);
      setToastMessage(`Đã sao chép ${label}: ${value}`);
    } catch {
      setToastMessage(`${label}: ${value}`);
    }
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === kind ? null : prev));
      setToastMessage(null);
    }, 2200);
  };

  return (
    <section
      id="intro"
      data-ws-intro=""
      data-ws-snap-section="0"
      className="relative flex min-h-svh flex-col justify-between pt-[76px] pb-4 sm:pt-[84px] sm:pb-6 lg:h-svh"
    >
      <Container className="relative z-10 flex flex-1 flex-col justify-between gap-4 lg:gap-5">
        {/* Middle Editorial Asymmetric Composition */}
        <div className="my-auto grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-4">
          {/* Left: Web DEVELOPER Headline */}
          <div className="lg:col-span-5">
            <h1 data-ws-hero-title="" className="select-none text-left">
              <span className="ws-serif-italic block pr-3 text-[clamp(3.1rem,min(7.8vw,10.5svh),7rem)] leading-[0.86] font-normal tracking-[-0.02em] text-accent">
                Web
              </span>
              <span className="mt-1 block font-display text-[clamp(2.25rem,min(5.2vw,7.1svh),5rem)] leading-[0.94] font-bold tracking-[-0.05em] uppercase text-ink">
                Developer.
              </span>
            </h1>
          </div>

          {/* Center: Open Viewport Window for the 3D Refractive Glass Orb */}
          <div
            aria-hidden="true"
            className="min-h-[clamp(140px,24svh,300px)] lg:col-span-3"
          />

          {/* Right: Concise Description Above 2 Action Buttons */}
          <div className="flex flex-col items-start space-y-4 lg:col-span-4 lg:ml-auto lg:max-w-[340px]">
            <p
              data-ws-hero-desc=""
              className="max-w-md text-[clamp(0.84rem,1.05vw,0.95rem)] leading-relaxed font-medium text-ink-muted lg:max-w-[340px]"
            >
              {siteConfig.tagline}
            </p>

            <div
              data-ws-hero-ctas=""
              className="flex w-full flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch lg:gap-3"
            >
              <button
                type="button"
                onClick={() => goToSection(1)}
                className="lg-btn lg-btn-dark inline-flex min-h-10 w-full items-center justify-center gap-2.5 rounded-full px-6 py-2.5 text-sm font-semibold sm:min-h-11 sm:w-auto lg:w-full xl:min-h-12 xl:px-7 xl:py-3.5"
              >
                <span>Khám phá sản phẩm</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M3.5 8H12.5M12.5 8L8.75 4.25M12.5 8L8.75 11.75"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => goToSection(2)}
                className="lg-btn lg-btn-light lg-refract inline-flex min-h-10 w-full items-center justify-center gap-2.5 rounded-full px-6 py-2.5 text-sm font-semibold sm:min-h-11 sm:w-auto lg:w-full xl:min-h-12 xl:px-7 xl:py-3.5"
              >
                <span>Xem bảng giá</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Utility Row: 4 Identical Clear-Glass Social Buttons + Next Stage Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div
            data-ws-hero-socials=""
            className="lg-tray inline-flex flex-wrap items-center gap-1.5 rounded-full p-1.5"
          >
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook cá nhân"
              title="Facebook"
              className="lg-btn lg-btn-light inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-semibold"
            >
              <FacebookAssetIcon size={15} />
              <span className="hidden sm:inline">Facebook</span>
            </a>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram cá nhân"
              title="Instagram"
              className="lg-btn lg-btn-light inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-semibold"
            >
              <InstagramAssetIcon size={15} />
              <span className="hidden sm:inline">Instagram</span>
            </a>

            <button
              type="button"
              onClick={() =>
                void handleCopy("zalo", "số Zalo", siteConfig.zaloValue)
              }
              aria-label="Sao chép số Zalo"
              title={`Zalo: ${siteConfig.zaloValue}`}
              className="lg-btn lg-btn-light inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-semibold"
            >
              <ZaloAssetIcon size={15} />
              <span className="hidden sm:inline">
                {copiedKey === "zalo" ? "Đã chép!" : "Zalo"}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                void handleCopy("email", "địa chỉ Email", siteConfig.contactEmail)
              }
              aria-label="Sao chép Email"
              title={siteConfig.contactEmail}
              className="lg-btn lg-btn-light inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-semibold"
            >
              <EmailAssetIcon size={15} />
              <span className="hidden sm:inline">
                {copiedKey === "email" ? "Đã chép!" : "Email"}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => goToSection(1)}
            className="lg-pill hidden min-h-10 items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-accent sm:inline-flex"
          >
            <span>Cuộn khám phá</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </Container>

      {/* Floating Clear Glass Copy Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="lg-nav lg-refract fixed right-4 bottom-5 z-50 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-semibold text-ink sm:right-6 sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent"
          />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
}
