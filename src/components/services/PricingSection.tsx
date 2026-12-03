"use client";

import { useWebServiceScroll } from "@/components/web-service/WebServiceMagneticScroller";
import { pricingPackages } from "@/content/pricing";
import type { PricingPackage } from "@/types/content";

export function PricingSection() {
  const { isHome, goToSection } = useWebServiceScroll();

  const handleSelectPackage = (pkg: PricingPackage) => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("select-ws-package", {
        detail: {
          name: pkg.name,
          startingPrice: pkg.startingPrice,
        },
      })
    );
    if (isHome) {
      goToSection(3);
      window.history.replaceState(null, "", "/web-service/#contact");
    } else {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3 lg:items-stretch lg:gap-5 xl:gap-7">
      {pricingPackages.map((pkg) => (
        <article
          key={pkg.id}
          data-ws-card=""
          data-ws-tilt=""
          className={`ws-pricing-card lg-refract flex flex-col justify-between rounded-3xl p-5 sm:p-6 xl:p-8 ${
            pkg.highlighted
              ? "lg-surface-featured lg:-translate-y-1.5 xl:-translate-y-2"
              : "lg-surface"
          }`}
        >
          <div className="space-y-3.5 xl:space-y-5">
            {/* Compact Badge + Delivery Timeline */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                  pkg.highlighted
                    ? "bg-accent text-white"
                    : "lg-pill text-accent"
                }`}
              >
                {pkg.badge}
              </span>
              <span className="font-mono text-xs font-medium text-ink-subtle">
                {pkg.estimatedDelivery}
              </span>
            </div>

            <h3 className="font-display text-[clamp(1.15rem,min(1.8vw,2.6svh),1.7rem)] font-bold tracking-[-0.025em] text-ink">
              {pkg.name}
            </h3>

            {/* Animated Count-Up Price inside Clear Glass Frame */}
            <div className="ws-pricing-price-box rounded-2xl border border-slate-900/10 bg-white/18 px-4 py-3 backdrop-blur-md xl:px-5 xl:py-4">
              <p
                data-ws-count-to={pkg.priceValue}
                data-ws-count-suffix={pkg.priceSuffix}
                className="font-display text-[clamp(1.6rem,min(2.6vw,3.8svh),2.45rem)] font-bold tracking-[-0.03em] tabular-nums text-ink"
              >
                {pkg.startingPrice}
              </p>
            </div>

            {/* 4 Concise Deliverables */}
            <ul className="space-y-2 text-[13px] font-medium text-ink-muted sm:text-sm xl:space-y-2.5 xl:text-[15px]">
              {pkg.includedFeatures.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      r="7"
                      fill="currentColor"
                      fillOpacity="0.12"
                    />
                    <path
                      d="M5 8.2L7 10.2L11.2 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-1 xl:mt-6">
            <button
              type="button"
              onClick={() => handleSelectPackage(pkg)}
              className={`lg-btn flex min-h-10 w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold xl:min-h-12 xl:px-6 xl:py-3 xl:text-[15px] ${
                pkg.highlighted
                  ? "lg-btn-dark"
                  : "lg-btn-light lg-refract"
              }`}
            >
              <span>{pkg.cta.label}</span>
              <svg
                width="14"
                height="14"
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
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
