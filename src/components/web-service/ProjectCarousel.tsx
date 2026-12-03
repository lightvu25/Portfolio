"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { Tag } from "@/components/ui/Tag";
import { isPlaceholder, type ImageAsset, type Project } from "@/types/content";

gsap.registerPlugin(Observer, useGSAP);

interface ProjectCarouselProps {
  projects: Project[];
}

/**
 * Interactive Single-Project Showcase Carousel:
 * Ultra-transparent glass surfaces let the particle mesh & 3D orb shine behind cards.
 */
export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const infoWrapRef = useRef<HTMLDivElement | null>(null);

  const total = projects.length;
  const project = projects[activeIndex] ?? projects[0];
  const slides: ImageAsset[] = project
    ? [project.cover, ...project.caseStudy.gallery]
    : [];
  const currentSlide = slides[slideIndex] ?? slides[0];

  const selectProject = useCallback(
    (nextIndex: number) => {
      if (total <= 1) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setActiveIndex(wrapped);
      setSlideIndex(0);
    },
    [total]
  );

  const goPrev = useCallback(
    () => selectProject(activeIndex - 1),
    [activeIndex, selectProject]
  );
  const goNext = useCallback(
    () => selectProject(activeIndex + 1),
    [activeIndex, selectProject]
  );

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage || total <= 1) return;

      const obs = Observer.create({
        target: stage,
        type: "touch",
        lockAxis: true,
        tolerance: 36,
        onLeft: () => goNext(),
        onRight: () => goPrev(),
      });

      return () => obs.kill();
    },
    { scope: stageRef, dependencies: [goNext, goPrev, total] }
  );

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      if (mediaWrapRef.current) {
        gsap.fromTo(
          mediaWrapRef.current,
          { clipPath: "inset(0 0 0 10%)", opacity: 0.35, scale: 1.03 },
          {
            clipPath: "inset(0 0 0 0%)",
            opacity: 1,
            scale: 1,
            duration: 0.62,
            ease: "expo.out",
            clearProps: "clipPath,transform",
          }
        );
      }

      if (infoWrapRef.current) {
        gsap.fromTo(
          infoWrapRef.current,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
    },
    { dependencies: [activeIndex, slideIndex] }
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    stage.addEventListener("keydown", onKeyDown);
    return () => stage.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  if (!project) return null;

  const paddedIndex = String(activeIndex + 1).padStart(2, "0");
  const paddedTotal = String(total).padStart(2, "0");
  const liveUrl =
    project.liveUrl && !isPlaceholder(project.liveUrl)
      ? project.liveUrl
      : "";
  const hasLiveUrl = Boolean(liveUrl);
  const cleanDomain = liveUrl
    ? liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    : project.slug;

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Trình diễn dự án web"
      data-ws-project-carousel=""
      className="space-y-3 xl:space-y-4 outline-none"
    >
      {/* Asymmetric Stage: Clear Transparent Glass Panels */}
      <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6 xl:gap-7">
        {/* Left Compact Active Project Card */}
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-5 xl:col-span-4">
          <div
            ref={infoWrapRef}
            data-ws-active-project=""
            className="lg-surface lg-refract space-y-3 rounded-3xl p-4 sm:p-5 xl:space-y-4 xl:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <span
                aria-live="polite"
                data-ws-project-counter=""
                className="lg-pill rounded-full px-3 py-1 font-mono text-xs font-semibold tabular-nums text-accent"
              >
                {paddedIndex} / {paddedTotal}
              </span>
              <span className="font-mono text-xs text-ink-subtle">
                {project.year}
              </span>
            </div>

            <div className="space-y-1">
              <h3
                data-ws-project-title=""
                className="font-display text-[clamp(1.35rem,min(2.2vw,3.4svh),2rem)] font-bold tracking-[-0.03em] text-ink"
              >
                {project.title}
              </h3>
              <p className="text-xs font-medium text-accent/90 sm:text-sm">
                {project.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 3).map((tech) => (
                <Tag key={tech} label={tech} tone="accent" />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-0.5 xl:gap-2.5 xl:pt-1">
              <Link
                href={`/web-service/work/${project.slug}/`}
                className="lg-btn lg-btn-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm xl:min-h-11 xl:px-5 xl:py-2.5"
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

              {hasLiveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lg-btn lg-btn-light lg-refract inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm xl:min-h-11 xl:px-5 xl:py-2.5"
                >
                  <span>Truy cập web</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Interactive Showcase Preview */}
        <div className="order-1 lg:order-2 lg:col-span-7 xl:col-span-8">
          <div
            className={`lg-surface-featured lg-refract mx-auto w-full overflow-hidden rounded-3xl p-2 sm:p-2.5 lg:mr-0 lg:ml-auto xl:p-3.5 ${
              slides.length > 1
                ? "lg:max-w-[min(100%,calc(45svh*1.78))] xl:max-w-[min(100%,calc(48svh*1.78))]"
                : "lg:max-w-[min(100%,calc(51svh*1.78))] xl:max-w-[min(100%,calc(53svh*1.78))]"
            }`}
          >
            <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white/25 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-slate-900/8 bg-white/30 px-3.5 py-1.5 sm:px-4 sm:py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-400/70" />
                  <span className="h-2 w-2 rounded-full bg-slate-400/70" />
                  <span className="h-2 w-2 rounded-full bg-accent/80" />
                </div>
                {hasLiveUrl ? (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] font-medium text-accent hover:underline"
                  >
                    {cleanDomain} ↗
                  </a>
                ) : (
                  <span className="font-mono text-[11px] font-medium text-ink-subtle">
                    {project.slug}
                  </span>
                )}
              </div>

              <div
                ref={mediaWrapRef}
                className="relative aspect-[16/9] w-full overflow-hidden"
              >
                {currentSlide &&
                  (hasLiveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ws-preview-link=""
                      aria-label={`Mở trang web ${project.title} (${cleanDomain})`}
                      className="group relative block h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                    >
                      <Image
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        width={currentSlide.width}
                        height={currentSlide.height}
                        priority
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <span className="lg-pill pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold text-accent opacity-0 shadow-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 translate-y-1">
                        <span>Mở trang web</span>
                        <span aria-hidden="true">↗</span>
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={`/web-service/work/${project.slug}/`}
                      data-ws-preview-link=""
                      aria-label={`Xem chi tiết ${project.title}`}
                      className="group relative block h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                    >
                      <Image
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        width={currentSlide.width}
                        height={currentSlide.height}
                        priority
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </Link>
                  ))}
              </div>
            </div>

            {slides.length > 1 && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  {slides.map((shot, sIdx) => {
                    const active = slideIndex === sIdx;
                    return (
                      <button
                        key={shot.src}
                        type="button"
                        aria-label={`Xem góc nhìn ${sIdx + 1} của ${project.title}`}
                        aria-pressed={active}
                        onClick={() => setSlideIndex(sIdx)}
                        className={`relative h-9 w-16 overflow-hidden rounded-xl transition-all sm:h-10 sm:w-18 xl:h-12 xl:w-22 ${
                          active
                            ? "ring-2 ring-accent ring-offset-2 ring-offset-transparent"
                            : "opacity-65 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={160}
                          height={100}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>

                {currentSlide?.caption && (
                  <p className="font-mono text-[11px] text-ink-subtle">
                    {currentSlide.caption}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Prev / Dot Tray / Next Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Dự án trước"
          className="lg-btn lg-btn-light lg-refract inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold sm:min-h-10 sm:px-5 sm:text-sm xl:min-h-11 xl:py-2"
        >
          <span aria-hidden="true">‹</span>
          <span>Dự án trước</span>
        </button>

        <div
          role="group"
          aria-label="Chọn nhanh dự án"
          className="lg-tray inline-flex items-center gap-2 rounded-full px-3 py-1.5 sm:py-2"
        >
          {projects.map((p, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={p.slug}
                type="button"
                aria-label={`Chọn dự án ${p.title}`}
                aria-pressed={active}
                onClick={() => selectProject(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  active
                    ? "w-7 bg-accent"
                    : "w-2.5 bg-ink/25 hover:bg-ink/45"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Dự án tiếp"
          className="lg-btn lg-btn-light lg-refract inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold sm:min-h-10 sm:px-5 sm:text-sm xl:min-h-11 xl:py-2"
        >
          <span>Dự án tiếp</span>
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </div>
  );
}
