import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { GlassOrbStage } from "@/components/web-service/GlassOrbStage";
import { InteractiveParticleNetwork } from "@/components/web-service/InteractiveParticleNetwork";
import { LiquidGlassDefs } from "@/components/web-service/LiquidGlassDefs";
import { WebServiceMagneticScroller } from "@/components/web-service/WebServiceMagneticScroller";
import { WebServiceMotion } from "@/components/web-service/WebServiceMotion";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.personName} — ${siteConfig.brandTitle}`,
    template: `%s | ${siteConfig.personName}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    title: `${siteConfig.personName} — ${siteConfig.brandTitle}`,
    description: siteConfig.description,
    siteName: siteConfig.brandTitle,
    locale: "vi_VN",
  },
};

export default function WebServiceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div
      lang="vi"
      className="web-service-root relative flex min-h-screen flex-col overflow-x-clip bg-paper text-ink"
    >
      <LiquidGlassDefs />
      <InteractiveParticleNetwork />
      <GlassOrbStage />
      <WebServiceMagneticScroller>
        <WebServiceMotion>
          <div className="relative z-10 flex min-h-screen flex-col">
            <SkipLink />
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </WebServiceMotion>
      </WebServiceMagneticScroller>
    </div>
  );
}
