"use client";

import { useEffect, useRef } from "react";

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  isCyan: boolean;
}

/**
 * Interactive Connected Particle Constellation Network (`z-0`):
 * Renders drifting tech nodes behind the 3D glass orb & translucent UI cards.
 * Nearby nodes connect with fine cobalt/sky lines and respond elastically
 * to cursor movement and pointer clicks.
 */
export function InteractiveParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes: ParticleNode[] = [];
    let rafId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const initNodes = () => {
      width = window.innerWidth;
      height = Math.max(window.innerHeight, 1);
      // 1x CSS resolution for consistently smooth 60fps performance
      canvas.width = width;
      canvas.height = height;

      const count = width < 768 ? 34 : 74;
      nodes = Array.from({ length: count }, (_, idx) => {
        const angle = (idx * 2.39996) % (Math.PI * 2);
        const speed = 0.18 + (idx % 5) * 0.06;
        const baseVx = Math.cos(angle) * speed;
        const baseVy = Math.sin(angle) * speed;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: baseVx,
          vy: baseVy,
          baseVx,
          baseVy,
          radius: 1.5 + (idx % 3) * 0.55,
          isCyan: idx % 3 === 0,
        };
      });
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const linkRadius = width < 768 ? 115 : 145;
      const pointerRadius = 185;

      if (animate) {
        for (const p of nodes) {
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 4 && distSq < pointerRadius * pointerRadius) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / pointerRadius) * 0.032;
              p.vx += (dx / dist) * pull;
              p.vy += (dy / dist) * pull;
            }
          }

          // Smoothly relax velocity back toward gentle natural drift
          p.vx += (p.baseVx - p.vx) * 0.02;
          p.vy += (p.baseVy - p.vy) * 0.02;

          // Cap max speed so nodes never clump hard
          const speedSq = p.vx * p.vx + p.vy * p.vy;
          if (speedSq > 4.5) {
            const s = Math.sqrt(speedSq);
            p.vx = (p.vx / s) * 2.1;
            p.vy = (p.vy / s) * 2.1;
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) {
            p.x = 0;
            p.vx = Math.abs(p.vx);
            p.baseVx = Math.abs(p.baseVx);
          } else if (p.x > width) {
            p.x = width;
            p.vx = -Math.abs(p.vx);
            p.baseVx = -Math.abs(p.baseVx);
          }
          if (p.y < 0) {
            p.y = 0;
            p.vy = Math.abs(p.vy);
            p.baseVy = Math.abs(p.baseVy);
          } else if (p.y > height) {
            p.y = height;
            p.vy = -Math.abs(p.vy);
            p.baseVy = -Math.abs(p.baseVy);
          }
        }
      }

      // Draw node-to-node mesh lines
      const linkRadiusSq = linkRadius * linkRadius;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkRadiusSq) {
            const alpha = (1 - Math.sqrt(dSq) / linkRadius) * 0.2;
            ctx.strokeStyle = `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw interactive tether lines to user pointer
      if (pointer.active) {
        const pRadSq = pointerRadius * pointerRadius;
        for (const n of nodes) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < pRadSq) {
            const alpha = (1 - Math.sqrt(dSq) / pointerRadius) * 0.36;
            ctx.strokeStyle = `rgba(14, 165, 233, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        ctx.fillStyle = n.isCyan
          ? "rgba(14, 165, 233, 0.58)"
          : "rgba(29, 78, 216, 0.46)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      const px = e.clientX;
      const py = e.clientY;
      pointer.x = px;
      pointer.y = py;
      pointer.active = true;

      const blastRadius = 220;
      const blastSq = blastRadius * blastRadius;
      for (const n of nodes) {
        const dx = n.x - px;
        const dy = n.y - py;
        const dSq = dx * dx + dy * dy;
        if (dSq > 4 && dSq < blastSq) {
          const d = Math.sqrt(dSq);
          const force = (1 - d / blastRadius) * 2.2;
          n.vx += (dx / d) * force;
          n.vy += (dy / d) * force;
        }
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      initNodes();
      if (reducedMotion) {
        drawFrame(false);
      }
    };

    initNodes();
    drawFrame(false);

    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave, {
        passive: true,
      });
      rafId = window.requestAnimationFrame(tick);
    }
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="ws-ambient-grid pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        data-ws-particle-canvas=""
        className="block h-full w-full"
      />
    </div>
  );
}
