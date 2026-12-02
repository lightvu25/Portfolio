"use client";

import Image from "next/image";
import Link from "next/link";

import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/types/content";

interface ProjectCardProps {
  project: Project;
  spotlight?: boolean;
}

export function ProjectCard({ project, spotlight = false }: ProjectCardProps) {
  const href = `/web-service/work/${project.slug}/`;

  return (
    <article
      data-ws-card=""
      data-ws-tilt=""
      className={`ws-glass-sheen group overflow-hidden rounded-3xl ${
        spotlight
          ? "ws-glass-card-featured grid lg:grid-cols-12"
          : "ws-glass-card flex h-full flex-col"
      }`}
    >
      {/* Browser-Bezel Media Preview Column */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`relative block overflow-hidden bg-gradient-to-br from-blue-50/80 via-white/50 to-sky-50/70 p-3 sm:p-4 ${
          spotlight ? "lg:col-span-7 lg:p-5" : ""
        }`}
      >
        <div className="overflow-hidden rounded-2xl border border-accent/14 bg-white/90 shadow-[0_12px_32px_-12px_rgba(15,35,95,0.12)]">
          {/* Minimal Optical Browser Top Bar */}
          <div className="flex items-center justify-between border-b border-accent/10 bg-slate-50/90 px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-300" />
              <span className="h-2 w-2 rounded-full bg-slate-300" />
              <span className="h-2 w-2 rounded-full bg-sky-400/75" />
            </div>
            <span className="font-mono text-[11px] font-medium text-ink-subtle">
              {project.category}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <div data-ws-parallax-media="" className="h-full w-full">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </Link>

      {/* Details Column */}
      <div
        className={`relative z-10 flex flex-col justify-between p-5 sm:p-7 ${
          spotlight ? "lg:col-span-5 lg:p-8" : "flex-1"
        }`}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-ink-subtle">
            <span className="inline-flex items-center gap-2 font-mono text-accent">
              <span>{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.projectType}</span>
            </span>
            <span className="font-mono">{project.year}</span>
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.7rem]">
              <Link
                href={href}
                className="transition-colors hover:text-accent focus-visible:text-accent"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-1 text-sm font-medium text-accent/90">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {project.summary}
          </p>

          {project.highlights.length > 0 && (
            <ul className="space-y-2 border-t border-accent/12 pt-4 text-sm text-ink-muted">
              {project.highlights
                .slice(0, spotlight ? 3 : 2)
                .map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.map((tech) => (
              <Tag key={tech} label={tech} tone="accent" />
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-accent/12 pt-5">
          <Link
            href={href}
            className="ws-glass-btn ws-glass-btn-primary inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm"
          >
            <span>Xem chi tiết dự án</span>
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
          </Link>

          <Link
            href="/web-service/#pricing"
            className="ws-glass-btn ws-glass-btn-secondary inline-flex min-h-10 items-center rounded-full px-4 py-2 text-xs font-semibold sm:text-sm"
          >
            Báo giá mẫu tương tự
          </Link>
        </div>
      </div>
    </article>
  );
}
