import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { SITE_CONFIG } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] pb-8 pt-14">
      <div className="site-container flex flex-col gap-10 md:flex-row md:justify-between">
        <div className="max-w-[340px]">
          <Link href="/" className="inline-flex items-center gap-2.5 text-ink">
            <BrandMark size={22} />
            <span className="text-[16px] font-semibold leading-none tracking-[-0.02em]">
              {SITE_CONFIG.brandName}
            </span>
          </Link>
          <p className="mt-3.5 text-[14px] leading-[1.6] text-ink-secondary">
            Local Linux VPS hosting in Malaysia for students, developers, and small teams.
          </p>
          <p className="mt-2.5 text-[12.5px] tabular-nums text-ink-muted">
            {SITE_CONFIG.legalName} ({SITE_CONFIG.registrationNo}) · {SITE_CONFIG.location}
          </p>

          <div className="mt-4 flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ResoNode on Instagram"
              className="surface-icon inline-flex h-9 w-9 items-center justify-center rounded-lg border text-ink-secondary transition-[color,background-color,border-color] duration-150 hover:border-[rgba(196,214,255,0.28)] hover:bg-[rgba(196,214,255,0.1)] hover:text-ink"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ResoNode on LinkedIn"
              className="surface-icon inline-flex h-9 w-9 items-center justify-center rounded-lg border text-ink-secondary transition-[color,background-color,border-color] duration-150 hover:border-[rgba(196,214,255,0.28)] hover:bg-[rgba(196,214,255,0.1)] hover:text-ink"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <line x1="8" y1="11" x2="8" y2="16.5" />
                <circle cx="8" cy="7.75" r="0.75" fill="currentColor" stroke="none" />
                <path d="M12 16.5v-5.5m0 2c0-1.4 1.1-2.5 2.5-2.5S17 11.6 17 13v3.5" />
              </svg>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-[minmax(120px,160px)_minmax(140px,180px)]">
          <div>
            <h4 className="mb-2.5 text-[13px] font-medium text-ink">Navigate</h4>
            <ul className="flex flex-col gap-0.5">
              {[
                { href: "/#features", label: "Features" },
                { href: "/#pricing", label: "Pricing" },
                { href: "/#hardware", label: "Hardware" },
                { href: "/#onboarding", label: "How it works" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-[14px] text-ink-secondary transition-colors duration-150 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2.5 text-[13px] font-medium text-ink">Order &amp; support</h4>
            <ul className="flex flex-col gap-0.5">
              <li>
                <a
                  href={SITE_CONFIG.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center text-[14px] text-ink-secondary transition-colors duration-150 hover:text-ink"
                >
                  Google Form
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center text-[14px] text-ink-secondary transition-colors duration-150 hover:text-ink"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="inline-flex min-h-[36px] items-center text-[14px] text-ink-secondary transition-colors duration-150 hover:text-ink"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-flex min-h-[36px] items-center text-[14px] text-ink-secondary transition-colors duration-150 hover:text-ink"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="site-container mt-10 border-t border-[var(--border)] pt-5 text-[12.5px] text-ink-muted">
        <span>&copy; 2026 {SITE_CONFIG.legalName}. All rights reserved.</span>
      </div>
    </footer>
  );
}
