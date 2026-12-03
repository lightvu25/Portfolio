import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCarousel } from "@/components/web-service/ProjectCarousel";
import { projects } from "@/content/projects";

/**
 * Stage 1 (`#products`) — Full-Viewport Single-Project Magnetic Stage
 */
export function WebServiceProducts() {
  return (
    <section
      id="products"
      data-ws-products=""
      data-ws-snap-section="1"
      className="relative flex min-h-svh flex-col pt-[76px] pb-4 sm:pt-[84px] sm:pb-5 lg:h-svh"
    >
      <Container className="relative z-10 my-auto space-y-3 sm:space-y-4">
        <SectionHeading
          index="02"
          eyebrow="Sản phẩm"
          title="Dự án tiêu biểu"
        />

        <ProjectCarousel projects={projects} />
      </Container>
    </section>
  );
}
