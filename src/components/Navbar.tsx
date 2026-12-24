"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SITE_CONFIG } from "@/lib/config";

const NAV_LINKS = [
  { href: "/#features", id: "features", label: "Features" },
  { href: "/#pricing", id: "pricing", label: "Pricing" },
  { href: "/#hardware", id: "hardware", label: "Hardware" },
  { href: "/#onboarding", id: "onboarding", label: "How it works" },
  { href: "/#faq", id: "faq", label: "FAQ" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const lockScrollSpyUntil = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);

      if (pathname !== "/") return;
      if (Date.now() < lockScrollSpyUntil.current) return;

      const anchorLine = window.scrollY + window.innerHeight * 0.32;
      const firstSection = document.getElementById(NAV_LINKS[0].id);
      if (!firstSection || anchorLine < firstSection.offsetTop) {
        setActiveId("");
        return;
      }

      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= anchorLine) {
          current = link.id;
        }
      }

      // Highlight the last section when near the bottom of the page
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        current = NAV_LINKS[NAV_LINKS.length - 1].id;
      }

      setActiveId(current);
    };

    if (pathname !== "/") {
      setActiveId("");
      onScroll();
    } else {
      const hashId = window.location.hash.replace("#", "");
      if (hashId && NAV_LINKS.some((l) => l.id === hashId)) {
        setActiveId(hashId);
      } else {
        onScroll();
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (id: string, closeDrawer = false) => {
    setActiveId(id);
    lockScrollSpyUntil.current = Date.now() + 750;
    if (closeDrawer) setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color] duration-150 ease-smooth ${
        scrolled ? "surface-nav-scrolled" : "surface-nav-top"
      }`}
    >
      <div className="site-container flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => {
            setActiveId("");
            lockScrollSpyUntil.current = Date.now() + 750;
          }}
          className="inline-flex shrink-0 items-center gap-2.5 text-ink"
        >
          <BrandMark size={24} />
          <span className="text-[16px] font-semibold leading-none tracking-[-0.02em]">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 min-[820px]:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === "/" && activeId === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1.5 text-[13.5px] transition-colors duration-150 ${
                  isActive ? "font-medium text-ink" : "font-normal text-ink-secondary hover:text-ink"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-accent transition-[opacity,transform] duration-200 ease-smooth ${
                    isActive ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 min-[820px]:flex">
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13.5px] text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            WhatsApp
          </a>
          <a
            href={SITE_CONFIG.googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-light min-h-[36px] px-3.5 text-[13px]"
          >
            <span>Purchase</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors duration-150 hover:bg-white/[0.06] min-[820px]:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-drawer"
          className="surface-drawer border-y min-[820px]:hidden"
        >
          <div className="site-container flex flex-col gap-5 py-3 pb-6">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === "/" && activeId === link.id;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.id, true)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-[44px] items-center gap-2.5 border-b border-[var(--border)] text-[15px] font-medium transition-colors duration-150 last:border-b-0 ${
                      isActive ? "text-accent" : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2.5">
              <a
                href={SITE_CONFIG.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-light w-full"
              >
                <span>Purchase Now</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-ghost w-full"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
