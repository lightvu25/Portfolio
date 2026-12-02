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
      className="relative flex min-h-svh flex-col justify-center pt-20 pb-5 sm:pt-22 sm:pb-6 lg:h-svh"
    >
      <Container className="relative z-10 space-y-4 sm:space-y-5">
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
