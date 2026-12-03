import { Container } from "@/components/layout/Container";
import { PricingSection } from "@/components/services/PricingSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Stage 2 (`#pricing`) — Full-Viewport 3-Tier Pricing Stage
 * Strictly fits within 100svh on desktop so Magnetic Scroll locks cleanly at Stage 2.
 */
export function WebServicePricing() {
  return (
    <section
      id="pricing"
      data-ws-pricing=""
      data-ws-snap-section="2"
      className="relative flex min-h-svh flex-col pt-[76px] pb-4 sm:pt-[84px] sm:pb-5 lg:h-svh"
    >
      <Container className="relative z-10 my-auto space-y-3.5 sm:space-y-5 xl:space-y-7">
        <SectionHeading
          index="03"
          eyebrow="Bảng giá"
          title="Ba gói giải pháp minh bạch"
        />

        <PricingSection />
      </Container>
    </section>
  );
}
