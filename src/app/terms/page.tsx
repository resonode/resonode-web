import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TERMS_CLAUSES, TERMS_LAST_UPDATED } from "@/data/terms";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for ${SITE_CONFIG.legalName} (${SITE_CONFIG.registrationNo}) VPS hosting services, covering root access, dynamic IPv4, availability, expiry, and daily backups.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main id="main" className="min-h-[70vh] py-14 min-[960px]:py-20">
        <div className="site-container max-w-[820px]">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-[13.5px] text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <header className="border-b border-[var(--border)] pb-8">
            <p className="mb-3 text-[13px] font-medium text-accent">Legal</p>
            <h1 className="text-[clamp(30px,4.4vw,44px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-[15px] leading-[1.6] text-ink-secondary">
              These terms apply to all Linux VPS services provided by{" "}
              <strong className="font-medium text-ink">
                {SITE_CONFIG.legalName} ({SITE_CONFIG.registrationNo})
              </strong>
              . By submitting an order or renewal via our Google Form, you agree to the terms
              outlined below.
            </p>
            <p className="mt-3 font-mono text-[12px] tabular-nums text-ink-muted">
              Last updated: {TERMS_LAST_UPDATED}
            </p>
          </header>

          <ol className="divide-y divide-[var(--border)]">
            {TERMS_CLAUSES.map((clause) => (
              <li
                key={clause.num}
                className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-5"
              >
                <span className="font-mono text-[12.5px] tabular-nums text-accent sm:pt-1">
                  {clause.num}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
                    {clause.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-ink-secondary">
                    {clause.body}
                  </p>
                  {clause.remedy && (
                    <div className="surface-card mt-4 rounded-[12px] border px-4 py-3.5 sm:px-5">
                      <p className="text-[14px] leading-[1.65] text-ink-secondary">
                        {clause.remedy}
                      </p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="surface-cta mt-6 flex flex-col gap-5 rounded-[16px] border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h3 className="text-[16px] font-medium text-ink">
                Questions about these terms?
              </h3>
              <p className="mt-1 text-[14px] text-ink-secondary">
                Reach out directly on WhatsApp or email{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-ink underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-col gap-2.5 min-[480px]:flex-row sm:shrink-0">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-light"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
              </a>
              <Link href="/#pricing" className="btn-base btn-ghost">
                View plans
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
