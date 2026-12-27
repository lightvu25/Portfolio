"use client";

import { PxlKitIcon } from "@pxlkit/core";
import { Download } from "@pxlkit/ui";
import { PixelButton } from "@pxlkit/ui-kit/actions";
import {
  ChevronDownIcon,
  type Tone,
  useClickOutside,
} from "@pxlkit/ui-kit/common";
import { useCallback, useEffect, useRef, useState } from "react";

import type { GameDownloadItem } from "@/content/games";

interface GameDownloadsDropdownProps {
  gameId: string;
  gameTitle: string;
  label?: string;
  downloads: GameDownloadItem[];
  tone: Tone;
  accentHex: string;
  variant?: "solid" | "soft" | "outline";
  isStageActive: boolean;
  fullWidthOnMobile?: boolean;
}

export function GameDownloadsDropdown({
  gameId,
  gameTitle,
  label = "Downloads",
  downloads,
  tone,
  accentHex,
  variant = "soft",
  isStageActive,
  fullWidthOnMobile = false,
}: GameDownloadsDropdownProps) {
  const [open, setOpen] = useState(false);
  const [prevActive, setPrevActive] = useState(isStageActive);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (prevActive !== isStageActive) {
    setPrevActive(isStageActive);
    if (!isStageActive && open) {
      setOpen(false);
    }
  }

  const isOpen = open && isStageActive;
  const menuId = `${gameId}-downloads-menu`;

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  useClickOutside(rootRef, closeMenu);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className={fullWidthOnMobile ? "w-full sm:w-auto" : "inline-flex"}
    >
      <PixelButton
        ref={triggerRef}
        type="button"
        tone={tone}
        variant={variant}
        size="md"
        iconLeft={<PxlKitIcon icon={Download} size={14} />}
        iconRight={
          <ChevronDownIcon
            className={`transition-transform duration-150 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        }
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={fullWidthOnMobile ? "w-full sm:w-auto" : "w-auto"}
      >
        {label} ({downloads.length})
      </PixelButton>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={`${gameTitle} download files`}
          data-inner-scroll
          className="pxl-corner-md absolute bottom-full left-0 z-50 mb-2 w-full overflow-hidden border-2 bg-[#04070E]/96 backdrop-blur-md sm:w-80"
          style={{
            borderColor: accentHex,
            boxShadow: `0 0 28px ${accentHex}33, 0 12px 32px rgba(0, 0, 0, 0.72)`,
          }}
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#070B14] px-3 py-1.5 font-mono text-[10px] tracking-wider text-retro-muted uppercase">
            <span className="flex items-center gap-1.5 text-white/90">
              <span
                aria-hidden="true"
                className="h-2 w-2"
                style={{
                  backgroundColor: accentHex,
                  boxShadow: `0 0 6px ${accentHex}`,
                }}
              />
              <span>DOWNLOAD FILES</span>
            </span>
            <span style={{ color: accentHex }}>
              {String(downloads.length).padStart(2, "0")}
            </span>
          </div>

          <div className="pixel-scrollbar max-h-[40dvh] divide-y divide-white/8 overflow-y-auto p-1">
            {downloads.map((item, idx) => {
              const trimmedUrl = item.url.trim();
              const hasUrl = Boolean(trimmedUrl);
              const isExternal = /^https?:\/\//i.test(trimmedUrl);
              const useDownloadAttr = item.directDownload ?? !isExternal;
              const indexLabel = String(idx + 1).padStart(2, "0");

              if (!hasUrl) {
                return (
                  <div
                    key={`${item.label}-${idx}`}
                    role="menuitem"
                    aria-disabled="true"
                    className="flex cursor-not-allowed items-center justify-between gap-2.5 px-2.5 py-2 text-left opacity-55"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="shrink-0 font-mono text-[10px]"
                        style={{ color: accentHex }}
                      >
                        {indexLabel}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-mono text-xs text-white/85">
                          {item.label}
                        </p>
                        {item.meta && (
                          <p className="truncate font-mono text-[10px] text-retro-muted">
                            {item.meta}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 border border-white/15 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-white/45 uppercase">
                      NO LINK
                    </span>
                  </div>
                );
              }

              return (
                <a
                  key={`${item.label}-${idx}`}
                  href={trimmedUrl}
                  role="menuitem"
                  download={useDownloadAttr ? "" : undefined}
                  target={
                    isExternal && !item.directDownload ? "_blank" : undefined
                  }
                  rel={
                    isExternal && !item.directDownload
                      ? "noopener noreferrer"
                      : undefined
                  }
                  onClick={closeMenu}
                  className="group flex items-center justify-between gap-2.5 px-2.5 py-2 text-left transition-colors hover:bg-white/8 focus-visible:bg-white/10 focus-visible:outline-none"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="shrink-0 font-mono text-[10px]"
                      style={{ color: accentHex }}
                    >
                      {indexLabel}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-medium text-[#D8E5FA] transition-colors group-hover:text-white">
                        {item.label}
                      </p>
                      {item.meta && (
                        <p className="truncate font-mono text-[10px] text-retro-muted">
                          {item.meta}
                        </p>
                      )}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 opacity-75 transition-transform duration-150 group-hover:translate-y-0.5 group-hover:opacity-100"
                    style={{ color: accentHex }}
                  >
                    <PxlKitIcon icon={Download} size={13} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
