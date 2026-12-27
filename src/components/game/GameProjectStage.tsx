"use client";

import { PxlKitIcon } from "@pxlkit/core";
import { ExternalLink, Play } from "@pxlkit/ui";
import { PixelButton } from "@pxlkit/ui-kit/actions";
import { PixelBadge } from "@pxlkit/ui-kit/data-display";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  resolveGameMedia,
  type GameProject,
  type MediaOrientation,
  type ResolvedGameMediaItem,
} from "@/content/games";
import { GitHubAssetIcon } from "./AssetLinkIcons";
import { GameDownloadsDropdown } from "./GameDownloadsDropdown";
import { useMagneticScroll } from "./MagneticScroller";

function PixelImageIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="currentColor"
        d="M1 2h10v8H1V2zm1 1v6h8V3H2zm1 1h2v2H3V4zm4 1h1v1h1v2H3V7h1V6h2v1h1V5z"
      />
    </svg>
  );
}

function PixelChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      {direction === "left" ? (
        <path
          fill="currentColor"
          d="M5 1h1v1H5V1zM4 2h1v1H4V2zM3 3h1v2H3V3zM4 5h1v1H4V5zM5 6h1v1H5V6z"
        />
      ) : (
        <path
          fill="currentColor"
          d="M2 1h1v1H2V1zM3 2h1v1H3V2zM4 3h1v2H4V3zM3 5h1v1H3V5zM2 6h1v1H2V6z"
        />
      )}
    </svg>
  );
}

function MediaThumbnailPreview({
  item,
  accentHex,
}: {
  item: ResolvedGameMediaItem;
  accentHex: string;
}) {
  return (
    <>
      {item.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.poster}
          alt={item.label}
          loading="lazy"
          className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
        />
      ) : item.type === "video" && item.src ? (
        <video
          src={`${item.src}#t=0.1`}
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#09111E] font-mono text-[9px] tracking-wider text-white/60 uppercase">
          {item.type === "video" ? "DEMO" : "SHOT"}
        </div>
      )}
      {item.type === "video" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-1 inline-flex items-center gap-0.5 border bg-[#04070E]/90 px-1 py-0.5 font-mono text-[8px] leading-none font-semibold tracking-wider text-white uppercase"
          style={{ borderColor: accentHex }}
        >
          <PxlKitIcon icon={Play} size={7} />
          <span>DEMO</span>
        </span>
      )}
    </>
  );
}

function PixelFullscreenIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="currentColor"
        d="M1 1h4v1H2v3H1V1zm6 0h4v4h-1V2H7V1zM1 7h1v3h3v1H1V7zm9 0h1v4H7v-1h3V7z"
      />
    </svg>
  );
}

function PixelSoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      <path fill="currentColor" d="M1 4h2l3-2v8L3 8H1V4z" />
      {muted ? (
        <path
          fill="currentColor"
          d="M8 4h1v1h1V4h1v1h-1v2h1v1h-1V7H9v1H8V7h1V5H8V4z"
        />
      ) : (
        <path
          fill="currentColor"
          d="M8 4h1v4H8V4zm2-2h1v8h-1V2z"
        />
      )}
    </svg>
  );
}

function PixelBullet({ color }: { color: string }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="mt-1.5 shrink-0"
      style={{ filter: `drop-shadow(0 0 5px ${color})` }}
    >
      <rect x="2" y="1" width="4" height="6" fill={color} />
      <rect x="1" y="2" width="6" height="4" fill={color} />
      <rect x="3" y="3" width="2" height="2" fill="#FFFFFF" />
    </svg>
  );
}

export function GameProjectStage({
  game,
  stageIndex,
  totalGames,
  mediaOnLeft = stageIndex % 2 === 0,
}: {
  game: GameProject;
  stageIndex: number;
  totalGames: number;
  mediaOnLeft?: boolean;
}) {
  const { activeIndex } = useMagneticScroll();
  const isActive = activeIndex === stageIndex;

  const [mediaIdx, setMediaIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaContainerRef = useRef<HTMLDivElement | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const mediaItems = useMemo(() => resolveGameMedia(game), [game]);
  const safeMediaIdx =
    mediaItems.length > 0 ? Math.min(mediaIdx, mediaItems.length - 1) : 0;
  const activeMedia = mediaItems[safeMediaIdx];
  const hasVideoFile =
    activeMedia?.type === "video" && Boolean(activeMedia.src);
  const activeOrientation: MediaOrientation =
    activeMedia?.orientation ?? game.mediaOrientation ?? "landscape";
  const isPortrait = activeOrientation === "portrait";
  const videoDemoIdx = useMemo(
    () => mediaItems.findIndex((item) => item.type === "video"),
    [mediaItems]
  );

  const hasLiveUrl = Boolean(game.liveUrl?.trim());
  const hasSourceUrl = Boolean(game.sourceUrl?.trim());
  const downloads = game.downloads ?? [];
  const hasDownloads = downloads.length > 0;
  const actionCount =
    Number(hasLiveUrl) + Number(hasDownloads) + Number(hasSourceUrl);

  const handlePrevMedia = useCallback(() => {
    if (mediaItems.length <= 1) return;
    setMediaIdx((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
  }, [mediaItems.length]);

  const handleNextMedia = useCallback(() => {
    if (mediaItems.length <= 1) return;
    setMediaIdx((prev) => (prev + 1) % mediaItems.length);
  }, [mediaItems.length]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === mediaContainerRef.current);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, []);

  // Left/Right arrow keys step through video demo & screenshots while this stage is active
  useEffect(() => {
    if (!isActive || mediaItems.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevMedia();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNextMedia();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive, mediaItems.length, handlePrevMedia, handleNextMedia]);

  // Keep selected thumbnail visible inside the scrollable strip without shifting page scroll
  useEffect(() => {
    const strip = thumbStripRef.current;
    const thumb = thumbButtonRefs.current[safeMediaIdx];
    if (!strip || !thumb) return;

    if (isPortrait) {
      const top = thumb.offsetTop;
      const bottom = top + thumb.offsetHeight;
      if (top < strip.scrollTop) {
        strip.scrollTo({ top: Math.max(0, top - 4), behavior: "smooth" });
      } else if (bottom > strip.scrollTop + strip.clientHeight) {
        strip.scrollTo({
          top: bottom - strip.clientHeight + 4,
          behavior: "smooth",
        });
      }
    } else {
      const left = thumb.offsetLeft;
      const right = left + thumb.offsetWidth;
      if (left < strip.scrollLeft) {
        strip.scrollTo({ left: Math.max(0, left - 4), behavior: "smooth" });
      } else if (right > strip.scrollLeft + strip.clientWidth) {
        strip.scrollTo({
          left: right - strip.clientWidth + 4,
          behavior: "smooth",
        });
      }
    }
  }, [safeMediaIdx, isPortrait]);

  // Auto-play gameplay demo ONLY while this stage is active; pause immediately on exit
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !hasVideoFile) return;

    if (isActive) {
      vid.play().catch(() => {
        // Ignore browser autoplay block if unmuted manually
      });
    } else {
      vid.pause();
    }
  }, [isActive, hasVideoFile, safeMediaIdx]);

  const handleFullscreen = () => {
    const el = mediaContainerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  return (
    <section
      id={game.id}
      data-snap-section={stageIndex}
      style={
        {
          "--game-accent": game.theme.accentHex,
        } as React.CSSProperties
      }
      className="relative z-10 flex min-h-[100dvh] w-full flex-col justify-between px-3.5 pt-3.5 pb-4 sm:py-5 sm:pr-24 sm:pl-7 md:pr-24 md:pl-8 lg:h-[100dvh] lg:py-[clamp(1rem,2.4dvh,2.25rem)] lg:pr-24 lg:pl-12 xl:pr-28 xl:pl-16"
    >
      {/* Top Status Bar (padded right on desktop/tablet/mobile so [CRT: ON/OFF] never collides) */}
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pr-20 pb-2 font-mono text-[11px] tracking-wider text-retro-muted sm:pr-24 sm:pb-2.5 sm:text-xs lg:pr-28">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5"
              style={{
                backgroundColor: game.theme.accentHex,
                boxShadow: `0 0 8px ${game.theme.accentHex}`,
              }}
            />
            <span className="text-retro-text sm:hidden">
              PROJECT {game.index} / 0{totalGames}
            </span>
            <span className="hidden text-retro-text sm:inline">
              Game Projects // {game.index} — 0{totalGames}
            </span>
          </div>
          <span className="hidden sm:inline">
            {game.engine} · {game.year}
          </span>
        </div>
      </div>

      {/* Main Two-Column Showcase (Mobile/Tablet: Media TOP, Title + Description BELOW | Desktop: Alternating Left/Right) */}
      <div className="mx-auto my-auto grid w-full max-w-[1440px] items-center gap-3.5 py-2 sm:gap-4 sm:py-3 lg:grid-cols-12 lg:gap-7 xl:gap-10">
        {/* INFO COLUMN: Title, Badges, Long Scrollable Bullet Description, Buttons */}
        <div
          data-stage-info
          className={`order-2 flex min-h-0 min-w-0 flex-col justify-between space-y-2.5 sm:space-y-3.5 lg:col-span-5 lg:max-h-[78dvh] ${
            mediaOnLeft ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="flex flex-col gap-1.5 sm:gap-2.5">
            <div className="order-3 flex flex-wrap items-center gap-1.5 sm:order-1 sm:gap-2">
              <PixelBadge tone={game.theme.pxlTone} size="sm">
                {game.genre}
              </PixelBadge>
              <PixelBadge tone="neutral" size="sm">
                {game.engine}
              </PixelBadge>
              {game.teamInfo && (
                <PixelBadge tone="neutral" size="sm">
                  {game.teamInfo}
                </PixelBadge>
              )}
            </div>

            <h2
              className="order-1 font-display text-[clamp(1.5rem,min(3.4vw,4.8dvh),3rem)] leading-[1.04] font-bold tracking-wide text-white sm:order-2"
              style={{
                textShadow: `0 0 18px ${game.theme.accentHex}55`,
              }}
            >
              {game.title}
            </h2>

            <p
              className="order-2 font-mono text-[11px] tracking-wider uppercase sm:order-3 sm:text-xs"
              style={{ color: game.theme.accentHex }}
            >
              {game.subtitle} — {game.role}
            </p>
          </div>

          {/* Scrollable Long Description Box with Custom Pixel Bullets */}
          <div
            data-inner-scroll
            tabIndex={0}
            aria-label={`${game.title} feature breakdown`}
            className="pixel-scrollbar max-h-[22dvh] space-y-2.5 overflow-y-auto border-l-2 bg-[#04060A]/65 py-2 pr-2.5 pl-3 backdrop-blur-xs sm:max-h-[25dvh] sm:space-y-3 sm:pr-3 sm:pl-4 lg:max-h-[clamp(125px,33dvh,380px)]"
            style={{ borderColor: `${game.theme.accentHex}88` }}
          >
            <p className="text-[13px] leading-relaxed text-[#D8E5FA] sm:text-[15px]">
              {game.summary}
            </p>

            <ul className="space-y-2 pt-0.5 text-xs leading-relaxed text-[#BACCE8] sm:space-y-2.5 sm:pt-1 sm:text-sm">
              {game.features.map((feat, fIdx) => {
                const colonIdx = feat.indexOf(":");
                const hasLead = colonIdx > 0 && colonIdx <= 36;
                return (
                  <li key={fIdx} className="flex items-start gap-2.5">
                    <PixelBullet color={game.theme.accentHex} />
                    <span>
                      {hasLead ? (
                        <>
                          <strong className="font-semibold text-white">
                            {feat.slice(0, colonIdx + 1)}
                          </strong>
                          {feat.slice(colonIdx + 1)}
                        </>
                      ) : (
                        feat
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Action Buttons at bottom-left */}
          {actionCount > 0 && (
            <div
              className={
                actionCount === 2
                  ? "relative grid grid-cols-2 gap-2.5 pt-0.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:pt-1"
                  : "relative flex flex-wrap items-center gap-2.5 pt-0.5 sm:gap-3 sm:pt-1"
              }
            >
              {hasLiveUrl && (
                <PixelButton
                  asChild
                  tone={game.theme.pxlTone}
                  variant="solid"
                  size="md"
                  className={actionCount === 2 ? "w-full sm:w-auto" : "w-auto"}
                >
                  <a
                    href={game.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{game.liveLabel || "Gameplay"}</span>
                    <PxlKitIcon icon={ExternalLink} size={14} />
                  </a>
                </PixelButton>
              )}

              {hasDownloads && (
                <GameDownloadsDropdown
                  gameId={game.id}
                  gameTitle={game.title}
                  label={game.downloadsLabel || "Downloads"}
                  downloads={downloads}
                  tone={game.theme.pxlTone}
                  accentHex={game.theme.accentHex}
                  variant={hasLiveUrl ? "soft" : "solid"}
                  isStageActive={isActive}
                  fullWidthOnMobile={actionCount === 2}
                />
              )}

              {hasSourceUrl && (
                <PixelButton
                  asChild
                  tone="neutral"
                  variant="outline"
                  size="md"
                  className={actionCount === 2 ? "w-full sm:w-auto" : "w-auto"}
                >
                  <a
                    href={game.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{game.sourceLabel || "GitHub"}</span>
                    <span aria-hidden="true" className="inline-flex">
                      <GitHubAssetIcon size={14} />
                    </span>
                  </a>
                </PixelButton>
              )}
            </div>
          )}
        </div>

        {/* MEDIA COLUMN: Gameplay Video Monitor + Thumbnail Strip (Landscape 16:9 or Portrait 9:16) */}
        <div
          data-stage-media
          data-media-orientation={activeOrientation}
          className={`order-1 flex min-w-0 flex-col gap-2 lg:col-span-7 ${
            mediaOnLeft ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div
            className={
              isPortrait
                ? "mx-auto flex w-full items-stretch justify-center gap-2 sm:gap-3"
                : "flex w-full flex-col gap-2 sm:gap-2.5 lg:mx-auto lg:max-w-[min(100%,calc(48dvh*16/9))]"
            }
          >
            <div
              ref={mediaContainerRef}
              className={`pxl-corner-md relative flex flex-col overflow-hidden border-2 bg-[#030509] ${
                isFullscreen
                  ? "h-full w-full"
                  : isPortrait
                    ? "w-[clamp(160px,calc(44dvh*9/16),236px)] shrink-0 sm:w-[clamp(205px,calc(54dvh*9/16),300px)] lg:w-[clamp(190px,calc(62dvh*9/16),370px)]"
                    : "w-full"
              }`}
              style={{
                borderColor: game.theme.accentHex,
                boxShadow: `0 0 32px ${game.theme.accentHex}2A`,
              }}
            >
              {/* Clean Top Monitor Bezel Bar (never covers gameplay footage) */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#070B14] px-2.5 py-1 font-mono text-[10px] text-white sm:px-3 sm:py-1.5">
                <span className="flex min-w-0 items-center gap-1.5 truncate">
                  <span
                    aria-hidden="true"
                    className="inline-flex shrink-0"
                    style={
                      activeMedia?.type === "video"
                        ? { color: game.theme.accentHex }
                        : undefined
                    }
                  >
                    {activeMedia?.type === "video" ? (
                      <PxlKitIcon icon={Play} size={11} />
                    ) : (
                      <PixelImageIcon />
                    )}
                  </span>
                  <span className="truncate">{activeMedia?.label}</span>
                </span>

                <div className="flex shrink-0 items-center gap-1.5">
                  {videoDemoIdx >= 0 &&
                    safeMediaIdx !== videoDemoIdx &&
                    mediaItems.length > 3 && (
                      <button
                        type="button"
                        onClick={() => setMediaIdx(videoDemoIdx)}
                        aria-label="Jump to video demo"
                        title="Jump to Video Demo"
                        className="inline-flex items-center gap-1 border px-1.5 py-0.5 tracking-wider text-white transition-colors hover:bg-white/10"
                        style={{
                          borderColor: `${game.theme.accentHex}99`,
                          color: game.theme.accentHex,
                        }}
                      >
                        <PxlKitIcon icon={Play} size={9} />
                        <span>DEMO</span>
                      </button>
                    )}
                  {hasVideoFile && (
                    <button
                      type="button"
                      onClick={() => setMuted((m) => !m)}
                      aria-label={
                        muted
                          ? "Unmute gameplay video"
                          : "Mute gameplay video"
                      }
                      title={muted ? "Unmute" : "Mute"}
                      className="inline-flex items-center gap-1.5 border border-white/25 bg-[#04060A] px-2 py-0.5 tracking-wider text-white hover:border-white"
                    >
                      <PixelSoundIcon muted={muted} />
                      <span
                        className={
                          isPortrait && !isFullscreen
                            ? "hidden"
                            : "hidden sm:inline"
                        }
                      >
                        {muted ? "SOUND: OFF" : "SOUND: ON"}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Toggle fullscreen"
                    title="Fullscreen"
                    className="inline-flex items-center gap-1.5 border border-white/25 bg-[#04060A] px-2 py-0.5 tracking-wider text-white hover:border-white"
                  >
                    <PixelFullscreenIcon />
                    <span
                      className={
                        isPortrait && !isFullscreen
                          ? "hidden"
                          : "hidden sm:inline"
                      }
                    >
                      {isFullscreen ? "EXIT" : "FULLSCREEN"}
                    </span>
                  </button>
                </div>
              </div>

              <div
                className={
                  isFullscreen
                    ? "relative min-h-0 w-full flex-1 bg-[#050810]"
                    : isPortrait
                      ? "relative aspect-[9/16] w-full bg-[#050810]"
                      : "relative aspect-video w-full bg-[#050810]"
                }
              >
                {hasVideoFile && activeMedia ? (
                  <video
                    ref={videoRef}
                    key={activeMedia.src}
                    src={activeMedia.src}
                    poster={activeMedia.poster || undefined}
                    muted={muted}
                    loop
                    playsInline
                    preload="metadata"
                    className={
                      isPortrait || isFullscreen
                        ? "h-full w-full object-contain"
                        : "h-full w-full object-cover"
                    }
                  />
                ) : activeMedia?.poster ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeMedia.poster}
                    alt={activeMedia.caption || game.title}
                    className={
                      isPortrait || isFullscreen
                        ? "h-full w-full object-contain"
                        : "h-full w-full object-cover"
                    }
                  />
                ) : null}
              </div>

              {/* Bottom caption bar + Prev/Next gallery controls */}
              <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#070B14] px-2 py-1 font-mono text-[10px] text-retro-muted sm:px-3 sm:py-1.5 sm:text-[11px]">
                <span className="min-w-0 truncate">{activeMedia?.caption}</span>
                <div className="flex shrink-0 items-center gap-1.5">
                  {mediaItems.length > 1 && (
                    <button
                      type="button"
                      onClick={handlePrevMedia}
                      aria-label="Previous media"
                      title="Previous (←)"
                      className="inline-flex h-5 w-5 items-center justify-center border border-white/20 bg-[#04060A] text-white/80 transition-colors hover:border-white hover:text-white"
                    >
                      <PixelChevronIcon direction="left" />
                    </button>
                  )}
                  <span
                    className="min-w-[2.5ch] text-center tabular-nums"
                    style={{ color: game.theme.accentHex }}
                  >
                    {safeMediaIdx + 1}/{mediaItems.length}
                  </span>
                  {mediaItems.length > 1 && (
                    <button
                      type="button"
                      onClick={handleNextMedia}
                      aria-label="Next media"
                      title="Next (→)"
                      className="inline-flex h-5 w-5 items-center justify-center border border-white/20 bg-[#04060A] text-white/80 transition-colors hover:border-white hover:text-white"
                    >
                      <PixelChevronIcon direction="right" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Thumbnail Strip: Vertical Side Rail for Portrait | Scrollable Horizontal Strip for Landscape */}
            {isPortrait ? (
              <div className="relative w-[clamp(4.5rem,20vw,5.75rem)] shrink-0 sm:w-[clamp(6.25rem,10vw,8.25rem)]">
                <div
                  ref={thumbStripRef}
                  role="group"
                  aria-label={`Select gameplay video or screenshot for ${game.title}`}
                  data-inner-scroll
                  className={`pixel-scrollbar absolute inset-0 flex flex-col gap-1.5 sm:gap-2 ${
                    mediaItems.length > 3 ? "overflow-y-auto pr-1" : ""
                  }`}
                >
                  {mediaItems.map((item, idx) => {
                    const selected = idx === safeMediaIdx;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          thumbButtonRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => setMediaIdx(idx)}
                        aria-pressed={selected}
                        aria-label={item.label}
                        className={`group relative flex w-full flex-col overflow-hidden border-2 bg-[#060910] text-left transition-colors ${
                          mediaItems.length > 3
                            ? "aspect-[3/4] shrink-0"
                            : "min-h-0 flex-1"
                        }`}
                        style={{
                          borderColor: selected
                            ? game.theme.accentHex
                            : "rgba(255,255,255,0.16)",
                          boxShadow: selected
                            ? `0 0 12px ${game.theme.accentHex}55`
                            : "none",
                        }}
                      >
                        <div className="relative min-h-0 w-full flex-1 overflow-hidden">
                          <MediaThumbnailPreview
                            item={item}
                            accentHex={game.theme.accentHex}
                          />
                        </div>
                        <span
                          className="block shrink-0 truncate border-t border-white/10 bg-[#070B14] px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px]"
                          style={{
                            color: selected
                              ? game.theme.accentHex
                              : "#94A3B8",
                          }}
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div
                ref={thumbStripRef}
                role="group"
                aria-label={`Select gameplay video or screenshot for ${game.title}`}
                className="pixel-scrollbar relative flex items-center gap-1.5 overflow-x-auto pb-1.5 sm:gap-2"
              >
                {mediaItems.map((item, idx) => {
                  const selected = idx === safeMediaIdx;
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        thumbButtonRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setMediaIdx(idx)}
                      aria-pressed={selected}
                      aria-label={item.label}
                      className="group relative flex w-[6.5rem] shrink-0 flex-col overflow-hidden border-2 bg-[#060910] text-left transition-colors sm:w-[clamp(6.75rem,9.8vw,9.25rem)]"
                      style={{
                        borderColor: selected
                          ? game.theme.accentHex
                          : "rgba(255,255,255,0.16)",
                        boxShadow: selected
                          ? `0 0 12px ${game.theme.accentHex}55`
                          : "none",
                      }}
                    >
                      <div className="relative aspect-video w-full overflow-hidden">
                        <MediaThumbnailPreview
                          item={item}
                          accentHex={game.theme.accentHex}
                        />
                      </div>
                      <span
                        className="block truncate border-t border-white/10 bg-[#070B14] px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px]"
                        style={{
                          color: selected ? game.theme.accentHex : "#94A3B8",
                        }}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom margin spacer for clean vertical centering */}
      <div className="mx-auto hidden w-full max-w-[1440px] justify-between font-mono text-[10px] text-white/35 sm:flex">
        <span>PIXEL STAGE // {game.id.toUpperCase()}</span>
        <span>SCROLL FOR NEXT</span>
      </div>
    </section>
  );
}
