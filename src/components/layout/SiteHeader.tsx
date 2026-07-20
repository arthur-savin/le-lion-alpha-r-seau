"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import { IMAGES, NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Navigation principale"
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-all duration-300 sm:px-4 sm:py-3 md:px-6",
          scrolled
            ? "border border-border bg-white/95 shadow-md backdrop-blur-md"
            : "bg-white/90 backdrop-blur-sm md:bg-white/80"
        )}
      >
        <NavLink
          href="/#accueil"
          className="flex min-w-0 shrink items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${SITE.name} — Accueil`}
        >
          <Image
            src={IMAGES.logoHorizontal}
            alt={SITE.name}
            width={180}
            height={48}
            className="h-8 w-auto max-w-[140px] object-contain sm:h-10 sm:max-w-[180px]"
            style={{ width: "auto" }}
            priority
          />
        </NavLink>

        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <NavLink
                href={link.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              href="/jean-diallo"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Jean Diallo
            </Link>
          </li>
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="default" size="sm">
            <a href="/#contact">Devis gratuit</a>
          </Button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 hover:bg-muted lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6 text-primary" aria-hidden />
          ) : (
            <Menu className="h-6 w-6 text-primary" aria-hidden />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div
          className="mx-auto mt-2 flex max-h-[calc(100dvh-5rem)] max-w-7xl flex-col gap-1 overflow-y-auto rounded-xl border border-border bg-white p-4 shadow-xl lg:hidden"
          role="dialog"
          aria-label="Menu mobile"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-foreground hover:bg-muted"
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            href="/jean-diallo"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg px-3 py-3 text-sm font-medium text-foreground hover:bg-muted"
          >
            Jean Diallo
          </Link>
          <Link
            href="/services"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg px-3 py-3 text-sm font-medium text-foreground hover:bg-muted"
          >
            Tous nos services
          </Link>
          <Button asChild className="mt-2 w-full">
            <a href="/#contact" onClick={() => setMobileOpen(false)}>
              Devis gratuit
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
