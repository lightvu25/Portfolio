"use client";

import { useEffect, useRef, useState } from "react";

import {
  EmailAssetIcon,
  FacebookAssetIcon,
  InstagramAssetIcon,
  ZaloAssetIcon,
} from "@/components/game/AssetLinkIcons";
import { Container } from "@/components/layout/Container";
import { useWebServiceScroll } from "@/components/web-service/WebServiceMagneticScroller";
import { siteConfig } from "@/content/site";

interface SelectedPackageDetail {
  name?: string;
  startingPrice?: string;
}

function formatZaloDisplay(raw: string): string {
  return raw.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
}

/**
 * Stage 3 (`#contact`) — Final Full-Viewport Contact Section ("Hãy liên hệ tôi")
 * Displays all contact info cleanly beneath a centered heading on uniform
 * ultra-transparent glass surfaces, plus the 1-line bottom copyright bar on home.
 */
export function WebServiceContact() {
  const { isHome } = useWebServiceScroll();
  const [selectedPkg, setSelectedPkg] = useState<SelectedPackageDetail | null>(
    null
  );
  const [copiedZalo, setCopiedZalo] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const onSelectPackage = (e: Event) => {
      const detail = (e as CustomEvent<SelectedPackageDetail | undefined>)
        .detail;
      setSelectedPkg(detail?.name ? detail : null);
    };

    window.addEventListener("select-ws-package", onSelectPackage);
    return () => {
      window.removeEventListener("select-ws-package", onSelectPackage);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyZalo = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.zaloValue);
      setCopiedZalo(true);
      setToastMessage(`Đã sao chép số Zalo: ${siteConfig.zaloValue}`);
    } catch {
      setCopiedZalo(true);
      setToastMessage(`Zalo: ${siteConfig.zaloValue}`);
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedZalo(false);
      setToastMessage(null);
      timerRef.current = null;
    }, 2200);
  };

  const mailSubject = selectedPkg?.name
    ? `Tư vấn thiết kế Web — ${selectedPkg.name}${
        selectedPkg.startingPrice ? ` (${selectedPkg.startingPrice})` : ""
      }`
    : "Tư vấn thiết kế & phát triển Website";

  const mailBody = selectedPkg?.name
    ? `Chào bạn,\nMình quan tâm đến ${selectedPkg.name}${
        selectedPkg.startingPrice ? ` (${selectedPkg.startingPrice})` : ""
      } và muốn trao đổi thêm về dự án web mới.`
    : "Chào bạn,\nMình muốn trao đổi về việc thiết kế và phát triển website mới.";

  const mailHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(mailBody)}`;

  const zaloDisplay = formatZaloDisplay(siteConfig.zaloValue);

  return (
    <section
      id="contact"
      data-ws-contact=""
      data-ws-snap-section="3"
      className="relative flex min-h-svh flex-col justify-between pt-[76px] pb-4 sm:pt-[84px] sm:pb-5 lg:h-svh"
    >
      <Container className="relative z-10 my-auto flex flex-col items-center space-y-6 text-center sm:space-y-7">
        <div
          data-ws-section-head=""
          className="flex flex-col items-center space-y-3 text-center"
        >
          <h2
            data-ws-head-title=""
            data-ws-contact-title=""
            className="font-display text-[clamp(2rem,min(4.8vw,6.2svh),3.35rem)] leading-[1.08] font-bold tracking-[-0.035em] text-ink"
          >
            Hãy liên hệ tôi
          </h2>

          <div
            data-ws-rule=""
            aria-hidden="true"
            className="h-px w-24 origin-center bg-gradient-to-r from-transparent via-accent/40 to-transparent"
          />

          {selectedPkg?.name && (
            <p className="font-mono text-xs font-semibold text-accent">
              Gói quan tâm: {selectedPkg.name}
              {selectedPkg.startingPrice
                ? ` · ${selectedPkg.startingPrice}`
                : ""}
            </p>
          )}
        </div>

        {/* Visible Contact Row — 4 Uniform Clear Glass Icon Buttons */}
        <div
          data-ws-contact-list=""
          className="flex flex-nowrap items-center justify-center gap-3.5 sm:gap-5"
        >
          <button
            type="button"
            data-ws-card=""
            onClick={() => void handleCopyZalo()}
            aria-label={
              copiedZalo ? "Đã sao chép số Zalo" : `Sao chép Zalo ${zaloDisplay}`
            }
            title={`Zalo: ${zaloDisplay}`}
            className="lg-btn lg-btn-light lg-refract group flex h-14 w-14 items-center justify-center rounded-2xl sm:h-16 sm:w-16"
          >
            <ZaloAssetIcon size={26} />
          </button>

          <a
            href={mailHref}
            data-ws-card=""
            aria-label={`Gửi Email tới ${siteConfig.contactEmail}`}
            title={siteConfig.contactEmail}
            className="lg-btn lg-btn-light lg-refract group flex h-14 w-14 items-center justify-center rounded-2xl sm:h-16 sm:w-16"
          >
            <EmailAssetIcon size={24} />
          </a>

          <a
            href={siteConfig.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ws-card=""
            aria-label="Facebook"
            title="Facebook"
            className="lg-btn lg-btn-light lg-refract group flex h-14 w-14 items-center justify-center rounded-2xl sm:h-16 sm:w-16"
          >
            <FacebookAssetIcon size={24} />
          </a>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ws-card=""
            aria-label="Instagram"
            title="Instagram"
            className="lg-btn lg-btn-light lg-refract group flex h-14 w-14 items-center justify-center rounded-2xl sm:h-16 sm:w-16"
          >
            <InstagramAssetIcon size={24} />
          </a>
        </div>
      </Container>

      {isHome && (
        <Container className="relative z-10 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-3 text-xs text-ink-muted">
            <p className="font-medium text-ink">© 2026 · Web Development</p>
            <div className="flex flex-wrap items-center gap-4 font-medium">
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                Facebook
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                Instagram
              </a>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="transition-colors hover:text-accent"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
          </div>
        </Container>
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="lg-nav lg-refract fixed right-4 bottom-5 z-50 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-semibold text-ink sm:right-6 sm:text-sm"
        >
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
}
