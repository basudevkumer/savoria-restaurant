"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChefHat } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NAV_LINKS, SITE_CONFIG } from "@/constants";
import { useScrolled } from "@/hooks/useScrollY";
import { useClickOutside } from "@/hooks/useClickOutside";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const scrolled = useScrolled(60);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => setMenuOpen(false), [pathname]);

  useClickOutside(drawerRef, () => setMenuOpen(false));
  useLockBodyScroll(menuOpen);

  const isHome = pathname === "/";
  const solidBg = !isHome || scrolled;

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="hidden md:flex items-center justify-center gap-8 px-6 py-2 text-[0.7rem] tracking-widest uppercase bg-[#1A1208] text-[var(--color-gold-light)]">
        <span className="flex items-center gap-2">
          <Phone size={11} />
          {SITE_CONFIG.phone}
        </span>
        <span className="w-px h-3 bg-[var(--color-gold)] opacity-40" />
        <span>Mon – Sun · 11:00 AM – 12:00 AM</span>
        <span className="w-px h-3 bg-[var(--color-gold)] opacity-40" />
        <span className="hidden lg:block">{SITE_CONFIG.address}</span>
      </div>

      {/* MAIN NAVBAR */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full",
          "transition-all duration-500 ease-out",
          solidBg
            ? "bg-[var(--bg-base)]/95 backdrop-blur-md border-b border-[var(--border-default)] shadow-[var(--shadow-sm)]"
            : "bg-transparent border-b border-transparent"
        )}
        style={{ height: "var(--navbar-h, 80px)" }}
      >
        <div className="container-custom h-full flex items-center justify-between gap-8">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group" aria-label="Savoria Home">
            <span className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--color-gold)] text-[#1A1208] transition-transform duration-300 group-hover:scale-110">
              <ChefHat size={18} strokeWidth={1.75} />
            </span>
            <span className="heading-sm !text-[1.5rem] !leading-none tracking-wide">
              Savoria
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 caption transition-colors duration-200 hover:text-[var(--color-gold)]",
                    active ? "text-[var(--color-gold)]" : "text-[var(--text-secondary)]"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-4 right-4 h-px bg-[var(--color-gold)]",
                      "transition-transform duration-300 origin-left",
                      active ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3 shrink-0">
            {mounted && <ThemeToggle />}
            <Link href="/reservation" className="hidden md:flex btn btn-gold btn-sm">
              Book a Table
            </Link>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--color-gold)] hover:border-[var(--color-gold)] transition-all duration-200"
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* BACKDROP */}
      <div
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden",
          "transition-opacity duration-300",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMenuOpen(false)}
      />

      {/* MOBILE DRAWER */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-[min(320px,85vw)]",
          "bg-[var(--bg-base)] border-l border-[var(--border-default)]",
          "flex flex-col lg:hidden",
          "transition-transform duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
          menuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border-default)]">
          <Link href="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
            <span className="w-8 h-8 rounded-full bg-[var(--color-gold)] flex items-center justify-center text-[#1A1208]">
              <ChefHat size={15} strokeWidth={1.75} />
            </span>
            <span className="heading-sm !text-[1.25rem]">Savoria</span>
          </Link>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--color-gold)]"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex flex-col px-6 py-6 gap-1 flex-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-lg",
                  "heading-sm !text-[1.1rem] !font-normal transition-all duration-200",
                  active
                    ? "bg-[rgba(201,169,110,0.1)] text-[var(--color-gold)] border-l-2 border-[var(--color-gold)] pl-3"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-6 py-6 border-t border-[var(--border-default)] space-y-4">
          <Link href="/reservation" className="btn btn-gold w-full justify-center" onClick={() => setMenuOpen(false)}>
            Book a Table
          </Link>
          <div className="flex items-center justify-between">
            <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-2 text-sm-body hover:text-[var(--color-gold)] transition-colors">
              <Phone size={14} />
              {SITE_CONFIG.phone}
            </a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </>
  );
}
