import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { WebServiceContact } from "@/components/web-service/WebServiceContact";
import { getProjectBySlug, projects } from "@/content/projects";
import { isPlaceholder } from "@/types/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Không tìm thấy dự án" };
  }
  return {
    title: `${project.title} — Chi tiết sản phẩm`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { caseStudy } = project;
  const hasLiveUrl = Boolean(project.liveUrl && !isPlaceholder(project.liveUrl));

  return (
    <>
      {/* Minimal Glass Case Study Header */}
      <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16">
        <Container className="relative z-10 space-y-8">
          <nav
            aria-label="Đường dẫn điều hướng"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted"
          >
            <Link
              href="/web-service/#products"
              className="lg-btn lg-btn-light lg-refract rounded-full px-3.5 py-1.5 font-semibold text-accent"
            >
              ← Quay lại sản phẩm
            </Link>
            <span aria-hidden="true" className="text-ink-subtle">
              /
            </span>
            <span className="font-semibold text-ink">{project.title}</span>
          </nav>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              <span className="lg-pill inline-flex rounded-full px-3 py-1 font-mono text-xs font-semibold text-accent">
                DỰ ÁN {project.index}
              </span>

              <h1 className="font-display text-3xl font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                {project.title}
              </h1>

              <p className="font-display text-lg font-medium text-ink-muted sm:text-xl">
                {project.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {hasLiveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lg-btn lg-btn-dark inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
                >
                  <span>Truy cập website ↗</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  className="lg-btn lg-btn-dark inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
                >
                  <span>Tư vấn mẫu này</span>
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
                </a>
              )}
            </div>
          </div>

          <figure data-ws-card="" className="space-y-2.5">
            <div className="lg-surface-featured lg-refract overflow-hidden rounded-3xl p-2 sm:p-3">
              <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white/30">
                {hasLiveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Mở trang web ${project.title}`}
                    className="group block cursor-pointer"
                  >
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      width={project.cover.width}
                      height={project.cover.height}
                      priority
                      className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    />
                  </a>
                ) : (
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={project.cover.width}
                    height={project.cover.height}
                    priority
                    className="h-auto w-full"
                  />
                )}
              </div>
            </div>
          </figure>
        </Container>
      </section>

      {/* Concise Overview & Stack */}
      <section className="py-10 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div
            data-ws-card=""
            className="lg-surface lg-refract space-y-4 rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              Tổng quan
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              {caseStudy.overview}
            </p>
            <ul className="space-y-2.5 border-t border-slate-900/10 pt-4 text-sm font-medium text-ink-muted">
              {caseStudy.deliverables.map((deliv) => (
                <li key={deliv} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="font-bold text-accent">
                    ✓
                  </span>
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside
            data-ws-card=""
            className="lg-surface lg-refract space-y-6 rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Vai trò
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {project.role.map((item) => (
                  <Tag key={item} label={item} />
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-900/10 pt-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                Công nghệ
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Tag key={tech} label={tech} tone="accent" />
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-900/10 pt-5 text-sm">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                Năm triển khai
              </p>
              <p className="font-semibold text-ink">
                {project.year}
              </p>
            </div>
          </aside>
        </Container>
      </section>

      {/* Visual Gallery */}
      {caseStudy.gallery.length > 0 && (
        <section className="py-10 pb-20 sm:py-16 sm:pb-24">
          <Container className="space-y-8">
            <SectionHeading
              index="01"
              eyebrow="Giao diện"
              title="Khung hình thực tế"
            />
            <div className="grid gap-6">
              {caseStudy.gallery.map((shot) => (
                <div
                  key={shot.src}
                  data-ws-card=""
                  className="lg-surface lg-refract overflow-hidden rounded-3xl p-2 sm:p-3"
                >
                  <div className="overflow-hidden rounded-2xl bg-white/30">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      className="h-auto w-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <WebServiceContact />
    </>
  );
}
