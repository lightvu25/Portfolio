"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Advanced GSAP + ScrollTrigger + SplitText Choreography Controller for `/web-service`:
 * - SplitText character reveal on `#intro` Web DEVELOPER headline.
 * - SplitText word reveal + sapphire hairline draw on section headings.
 * - 3D perspective batched reveal for showcase, pricing & case study cards.
 * - Count-up numeral animations (`0 -> target`) on `[data-ws-count-to]` prices.
 * - Gentle 3D tilt on `[data-ws-tilt]` clear-glass pricing cards.
 */
export function WebServiceMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Hero Entrance Sequence (`#intro`)
        const intro = root.querySelector<HTMLElement>("[data-ws-intro]");
        if (intro) {
          const heroSpans = intro.querySelectorAll<HTMLElement>(
            "[data-ws-hero-title] > span"
          );
          const heroDesc = intro.querySelector<HTMLElement>(
            "[data-ws-hero-desc]"
          );
          const ctaBtns = intro.querySelectorAll<HTMLElement>(
            "[data-ws-hero-ctas] > *"
          );
          const socialBar = intro.querySelector<HTMLElement>(
            "[data-ws-hero-socials]"
          );

          heroSpans.forEach((span, idx) => {
            SplitText.create(span, {
              type: "chars",
              charsClass: "inline-block",
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.chars, {
                  y: 38,
                  rotationX: -22,
                  opacity: 0,
                  filter: "blur(6px)",
                  stagger: 0.025,
                  delay: idx * 0.14,
                  duration: 0.85,
                  ease: "expo.out",
                  clearProps: "filter,transform",
                });
              },
            });
          });

          if (heroDesc) {
            gsap.fromTo(
              heroDesc,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                delay: 0.18,
                duration: 0.76,
                ease: "expo.out",
                clearProps: "transform",
              }
            );
          }

          if (ctaBtns.length > 0) {
            gsap.fromTo(
              ctaBtns,
              { y: 24, scale: 0.96, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                stagger: 0.09,
                delay: 0.25,
                duration: 0.78,
                ease: "expo.out",
                clearProps: "transform",
              }
            );
          }

          if (socialBar) {
            gsap.fromTo(
              socialBar,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                delay: 0.36,
                duration: 0.7,
                ease: "power3.out",
                clearProps: "transform",
              }
            );
          }
        }

        // 2. Section Heading Word Reveals + Sapphire Hairline Rules
        const sectionHeads = gsap.utils.toArray<HTMLElement>(
          "[data-ws-section-head]",
          root
        );
        for (const head of sectionHeads) {
          const title = head.querySelector<HTMLElement>(
            "[data-ws-head-title]"
          );
          const rule = head.querySelector<HTMLElement>("[data-ws-rule]");

          if (title) {
            SplitText.create(title, {
              type: "words",
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.words, {
                  yPercent: 85,
                  opacity: 0,
                  stagger: 0.045,
                  duration: 0.82,
                  ease: "expo.out",
                  clearProps: "transform",
                  scrollTrigger: {
                    trigger: head,
                    start: "top 90%",
                    once: true,
                  },
                });
              },
            });
          }

          if (rule) {
            gsap.fromTo(
              rule,
              { scaleX: 0, opacity: 0.25 },
              {
                scaleX: 1,
                opacity: 1,
                duration: 0.92,
                ease: "expo.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: head,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          }
        }

        // 3. 3D Perspective Batch Reveal for Cards (`opacity` only so aria links stay accessible)
        const cards = gsap.utils.toArray<HTMLElement>("[data-ws-card]", root);
        if (cards.length > 0) {
          gsap.set(cards, {
            opacity: 0,
            y: 36,
            rotationX: 6,
            scale: 0.97,
            transformPerspective: 1100,
          });
          ScrollTrigger.batch(cards, {
            interval: 0.08,
            batchMax: 3,
            start: "top 92%",
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                rotationX: 0,
                scale: 1,
                duration: 0.82,
                stagger: 0.1,
                ease: "expo.out",
                overwrite: "auto",
                clearProps: "transform",
              });
            },
          });
        }

        // 4. Price Count-Up Animations (`0 -> target`)
        const counters = gsap.utils.toArray<HTMLElement>(
          "[data-ws-count-to]",
          root
        );
        for (const el of counters) {
          const target = Number(el.dataset.wsCountTo || "0");
          const suffix = el.dataset.wsCountSuffix || "";
          if (!Number.isFinite(target) || target <= 0) continue;

          const finalText = `${target.toLocaleString("vi-VN")}${suffix}`;
          el.textContent = `0${suffix}`;

          ScrollTrigger.create({
            trigger: el,
            start: "top 94%",
            once: true,
            onEnter: () => {
              const proxy = { val: 0 };
              gsap.to(proxy, {
                val: target,
                duration: 1.25,
                ease: "power3.out",
                onUpdate: () => {
                  el.textContent = `${Math.round(proxy.val).toLocaleString("vi-VN")}${suffix}`;
                },
                onComplete: () => {
                  el.textContent = finalText;
                },
              });
            },
          });
        }
      });

      // 5. Gentle Fine-Pointer 3D Micro-Tilt on Clear-Glass Cards
      const cleanups: (() => void)[] = [];
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const tiltCards = gsap.utils.toArray<HTMLElement>(
            "[data-ws-tilt]",
            root
          );
          for (const card of tiltCards) {
            gsap.set(card, { transformPerspective: 1100 });
            const rotX = gsap.quickTo(card, "rotationX", {
              duration: 0.35,
              ease: "power2.out",
            });
            const rotY = gsap.quickTo(card, "rotationY", {
              duration: 0.35,
              ease: "power2.out",
            });

            const onTiltMove = (e: PointerEvent) => {
              const rect = card.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
              const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
              rotX(-ny * 2.2);
              rotY(nx * 2.2);
            };

            const onTiltLeave = () => {
              rotX(0);
              rotY(0);
            };

            card.addEventListener("pointermove", onTiltMove, { passive: true });
            card.addEventListener("pointerleave", onTiltLeave, {
              passive: true,
            });
            cleanups.push(() => {
              card.removeEventListener("pointermove", onTiltMove);
              card.removeEventListener("pointerleave", onTiltLeave);
            });
          }
        }
      );

      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready
          .then(() => ScrollTrigger.refresh())
          .catch(() => {});
      }

      return () => {
        for (const fn of cleanups) fn();
        mm.revert();
      };
    },
    { scope: scopeRef, dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <div ref={scopeRef} className="relative z-10 flex min-h-screen flex-col">
      {children}
    </div>
  );
}
