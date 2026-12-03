"use client";

import { AnimatedPxlKitIcon } from "@pxlkit/core";
import { GlowPulse, SparkBurst } from "@pxlkit/effects";
import { PixelButton } from "@pxlkit/ui-kit/actions";
import { useToast } from "@pxlkit/ui-kit/toast";
import { useState } from "react";

import { gameProfile } from "@/content/profile";
import {
  EmailAssetIcon,
  GitHubAssetIcon,
  ZaloAssetIcon,
} from "./AssetLinkIcons";
import { FluidPixelBackdrop } from "./FluidPixelBackdrop";
import { useMagneticScroll } from "./MagneticScroller";

export function GameOutroFooter({ stageIndex }: { stageIndex: number }) {
  const { sections, goToSection } = useMagneticScroll();
  const { toast } = useToast();
  const [copied, setCopied] = useState<"email" | "zalo" | null>(null);

  const handleCopy = async (kind: "email" | "zalo", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
      toast.success(
        kind === "email" ? "Email copied!" : "Zalo number copied!",
        value
      );
    } catch {
      toast.info(
        kind === "email" ? "Contact Email:" : "Contact Zalo:",
        value
      );
    }
  };

  return (
    <section
      id="outro"
      data-snap-section={stageIndex}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#04060A] lg:h-[100dvh]"
    >
      {/* Exclusive Fluid-Pixel Interactive Cursor Background */}
      <FluidPixelBackdrop />

      {/* ── CENTER OUTRO: THANK YOU FOR WATCHING + HIRE ME ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-center justify-center px-4 py-[clamp(0.9rem,2.8dvh,2.5rem)] text-center sm:pr-24 sm:pl-8 lg:pr-24 lg:pl-12">
        <div className="mb-3 flex items-center gap-3 sm:mb-4">
          <AnimatedPxlKitIcon icon={SparkBurst} size={26} fps={8} />
          <span className="border border-retro-cyan/40 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-retro-cyan uppercase sm:px-3 sm:text-xs sm:tracking-[0.22em]">
            END OF REEL // STAGE CLEAR
          </span>
          <AnimatedPxlKitIcon icon={GlowPulse} size={26} fps={6} />
        </div>

        <p className="font-pixel-grid text-[clamp(1.75rem,min(5vw,6.6dvh),4.5rem)] leading-[1.06] font-bold tracking-[0.08em] text-[#ECF4FF] drop-shadow-[0_0_20px_rgba(0,240,255,0.55)]">
          THANK YOU FOR WATCHING
        </p>

        <div className="mt-[clamp(1rem,2.6dvh,1.75rem)] flex flex-col items-center gap-[clamp(0.6rem,1.5dvh,1rem)]">
          <h2 className="font-sans text-[clamp(1.6rem,min(3.4vw,4.6dvh),3rem)] font-bold tracking-wide text-[#00FF88] drop-shadow-[0_0_14px_rgba(0,255,136,0.45)]">
            Hire Me
          </h2>
          <p className="max-w-md text-xs leading-relaxed text-[#B6C9E8] sm:text-sm">
            Open to collaborations on 2D/3D games, gameplay systems, custom
            shaders, and real-time interactive projects.
          </p>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-3.5">
            <PixelButton
              type="button"
              tone="cyan"
              variant="solid"
              size="lg"
              iconLeft={
                <span aria-hidden="true" className="inline-flex">
                  <EmailAssetIcon size={16} color="#00F0FF" />
                </span>
              }
              onClick={() => void handleCopy("email", gameProfile.emailValue)}
            >
              {copied === "email" ? "Email Copied!" : "Email"}
            </PixelButton>

            <PixelButton
              type="button"
              tone="green"
              variant="outline"
              size="lg"
              iconLeft={
                <span aria-hidden="true" className="inline-flex">
                  <ZaloAssetIcon size={16} />
                </span>
              }
              onClick={() => void handleCopy("zalo", gameProfile.zaloValue)}
            >
              {copied === "zalo" ? "Zalo Copied!" : "Zalo"}
            </PixelButton>
          </div>
        </div>
      </div>

      {/* ── 2-TIER FOOTER (Upper: Name + Section Nav | Lower: Copyright + Contacts) ── */}
      <footer className="relative z-10 w-full border-t-2 border-retro-border-strong bg-[#04060A]/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1440px] px-4 sm:pr-24 sm:pl-8 lg:pr-24 lg:pl-12 xl:pr-28">
          {/* Upper Tier: Pixel Name Left + Page Section Navigation Right */}
          <div className="flex flex-col items-center justify-between gap-2.5 border-b border-retro-border/80 py-[clamp(0.6rem,1.4dvh,1.25rem)] text-center sm:flex-row sm:items-center sm:gap-4 sm:text-left">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-3 w-3 bg-[#00FF88] shadow-[0_0_10px_#00FF88]"
              />
              <span className="font-pixel-grid text-2xl font-bold tracking-wider text-[#ECF4FF] drop-shadow-[0_0_10px_rgba(0,240,255,0.4)] sm:text-3xl">
                {gameProfile.fullName}
              </span>
            </div>

            <nav
              aria-label="Section navigation"
              className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-end sm:gap-2"
            >
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => goToSection(sec.index)}
                  className="border border-retro-border bg-retro-surface/70 px-2.5 py-1 font-mono text-xs text-retro-muted transition-colors hover:border-retro-cyan hover:text-retro-cyan"
                >
                  {sec.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Lower Tier: Copyright Left + Contact Details Right (No link to /web-service) */}
          <div className="flex flex-col items-center justify-between gap-2.5 py-[clamp(0.55rem,1.2dvh,1rem)] text-center font-mono text-xs text-retro-muted sm:flex-row sm:items-center sm:gap-2 sm:text-left">
            <p>{gameProfile.copyrightNotice}</p>

            {/* Compact icon-only contacts on phone (< sm) */}
            <div className="flex items-center gap-3 sm:hidden">
              <button
                type="button"
                onClick={() => void handleCopy("email", gameProfile.emailValue)}
                aria-label={`Copy email ${gameProfile.emailValue}`}
                title={gameProfile.emailValue}
                className="inline-flex h-8 w-8 items-center justify-center border border-retro-border bg-retro-surface/70 text-[#FFD166] transition-colors hover:border-retro-cyan"
              >
                <EmailAssetIcon size={15} color="#FFD166" />
              </button>
              <button
                type="button"
                onClick={() => void handleCopy("zalo", gameProfile.zaloValue)}
                aria-label={`Copy Zalo ${gameProfile.zaloValue}`}
                title={gameProfile.zaloValue}
                className="inline-flex h-8 w-8 items-center justify-center border border-retro-border bg-retro-surface/70 transition-colors hover:border-retro-cyan"
              >
                <ZaloAssetIcon size={15} />
              </button>
              <a
                href={gameProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center border border-retro-border bg-retro-surface/70 text-retro-cyan transition-colors hover:border-retro-cyan hover:text-white"
              >
                <GitHubAssetIcon size={15} />
              </a>
            </div>

            {/* Full contact details on tablet/desktop (sm+) */}
            <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1">
              <span>Email: {gameProfile.emailValue}</span>
              <span>Zalo: {gameProfile.zaloValue}</span>
              <a
                href={gameProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-retro-cyan underline underline-offset-4 hover:text-white"
              >
                <GitHubAssetIcon size={14} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
