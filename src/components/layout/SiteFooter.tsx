"use client";

import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { useWebServiceScroll } from "@/components/web-service/WebServiceMagneticScroller";
import { navLinks, siteConfig } from "@/content/site";

export function SiteFooter() {
  const { isHome } = useWebServiceScroll();

  if (isHome) return null;

  return (
    <footer className="relative z-10 border-t border-slate-900/10 bg-white/20 backdrop-blur-md">
      <Container className="flex flex-col items-start justify-between gap-4 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:text-sm">
        <p className="font-medium text-ink">© 2026</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-slate-900/15 sm:inline-block"
          />
          <a
            href={siteConfig.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            Facebook
          </a>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            Instagram
          </a>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="transition-colors hover:text-accent"
          >
            {siteConfig.contactEmail}
          </a>
        </div>
      </Container>
    </footer>
  );
}
