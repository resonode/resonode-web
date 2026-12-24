import { ArrowUpRight, Globe, Server, ShieldCheck, Terminal } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SshPill } from "@/components/SshPill";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import {
  FAQS,
  FEATURES,
  HARDWARE_SPECS,
  HERO_METRICS,
  ONBOARDING_STEPS,
} from "@/data/plans";
import { SITE_CONFIG } from "@/lib/config";

const FEATURE_ICONS = {
  globe: Globe,
  terminal: Terminal,
  shield: ShieldCheck,
  server: Server,
} as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.brandName,
      legalName: SITE_CONFIG.legalName,
      url: SITE_CONFIG.siteUrl,
      logo: `${SITE_CONFIG.siteUrl}/icon.png`,
      email: SITE_CONFIG.email,
      areaServed: "MY",
      sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.linkedinUrl],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: SITE_CONFIG.contactPhone,
        email: SITE_CONFIG.email,
        areaServed: "MY",
        availableLanguage: ["en", "ms"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.siteUrl}/#website`,
      name: SITE_CONFIG.brandName,
      alternateName: SITE_CONFIG.legalName,
      url: SITE_CONFIG.siteUrl,
      publisher: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
      inLanguage: "en-MY",
    },
    {
      "@type": "Service",
      name: "ResoNode Linux VPS Hosting",
      serviceType: "Virtual Private Server (VPS) Hosting",
      provider: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
      areaServed: {
        "@type": "Country",
        name: "Malaysia",
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "MYR",
        lowPrice: "7.50",
        highPrice: "100.00",
        offerCount: 6,
        url: `${SITE_CONFIG.siteUrl}/#pricing`,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <a
        href="#main"
        className="fixed left-[-9999px] top-3 z-[100] rounded-lg bg-ink px-4 py-2.5 text-[14px] font-medium text-[var(--bg)] focus:left-4"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        {/* Hero — Clean, unobstructed full illustration beside left-aligned opening */}
        <section
          id="top"
          className="relative flex flex-col justify-center overflow-hidden pb-6 pt-12 min-[960px]:min-h-[640px] min-[960px]:flex-row min-[960px]:items-center min-[960px]:py-24"
        >
          {/* Desktop full-bleed background illustration (bg-[var(--bg)] lets mix-blend-lighten melt into #0B132A) */}
          <div
            className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden bg-[var(--bg)] min-[960px]:block"
            aria-hidden="true"
          >
            <img
              src="/images/resonode-illustration.jpg"
              alt=""
              className="hero-art-img"
              width={1920}
              height={1080}
              fetchPriority="high"
            />
            <div className="hero-art-scrim" />
          </div>

          <div className="site-container relative z-[1]">
            <div className="enter-seq flex min-w-0 max-w-[580px] flex-col items-start text-left">
              <SshPill />

              <h1 className="text-[clamp(32px,4.6vw,54px)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
                Malaysia&apos;s Dedicated
                <br />
                Student VPS Provider
              </h1>

              <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-ink-secondary md:text-[17px]">
                Ultra affordable Linux VPS built for student budgets. With our VPS, students can use their skills and imagination to be a Malaysian innovator.
              </p>

              <div className="mt-7 flex w-full flex-col gap-3 min-[480px]:w-auto min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center">
                <a
                  href={SITE_CONFIG.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-light min-h-[46px] px-[22px]"
                >
                  <span>Purchase Now</span>
                  <ArrowUpRight className="h-[15px] w-[15px]" strokeWidth={1.9} />
                </a>
                <a href="#pricing" className="btn-base btn-ghost min-h-[46px] px-[22px]">
                  Explore plans
                </a>
              </div>

              {/* Mobile illustration showcase tucked cleanly between CTAs and metrics */}
              <div
                className="relative -mx-5 mt-5 w-[calc(100%+40px)] overflow-hidden sm:mx-0 sm:w-full min-[960px]:hidden"
                aria-hidden="true"
              >
                <div className="relative mx-auto aspect-[1.45/1] w-full max-w-[520px] overflow-hidden bg-[var(--bg)]">
                  <img
                    src="/images/resonode-illustration.jpg"
                    alt=""
                    width={1920}
                    height={1080}
                    className="pointer-events-none absolute right-[-2%] top-[50%] h-auto w-[166%] max-w-none -translate-y-[53%] select-none mix-blend-lighten sm:w-[146%]"
                  />
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--bg)] to-transparent" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[var(--bg)] to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[var(--bg)] to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[var(--bg)] to-transparent" />
                </div>
              </div>

              <dl className="mt-4 grid w-full max-w-[500px] grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--border-strong)] pt-5 min-[960px]:mt-9 sm:grid-cols-4 sm:gap-5 min-[960px]:pt-6">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <dt className="mb-1 text-[12px] text-ink-muted">{metric.label}</dt>
                    <dd
                      className={`whitespace-nowrap text-[14.5px] font-medium text-ink ${metric.tabular ? "tabular-nums" : ""
                        }`}
                    >
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <div className="hairline-divider" aria-hidden="true" />

        {/* Features: Innovate Inside The Box */}
        <section id="features" className="section-fade py-[68px] min-[960px]:py-24">
          <div className="site-container">
            <div className="mx-auto max-w-[600px] text-center">
              <p className="mb-3 text-[13px] font-medium text-accent">
                Why deploy your project on a VPS?
              </p>
              <h2 className="text-[clamp(28px,3.8vw,40px)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
                Innovate Inside The Box
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-ink-secondary">
                Keep your university projects, APIs, and services online 24/7 with full Linux
                control.
              </p>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-4 min-[720px]:grid-cols-2 min-[720px]:gap-5">
              {FEATURES.map((feature) => {
                const Icon = FEATURE_ICONS[feature.icon];
                return (
                  <article
                    key={feature.index}
                    className="surface-card-interactive flex flex-col gap-3 rounded-[14px] border p-7 transition-[border-color,background] duration-150"
                  >
                    <div className="mb-1.5 flex items-center justify-between">
                      <div
                        className="surface-icon inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border text-ink"
                        aria-hidden="true"
                      >
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                      </div>
                      <span className="font-mono text-[12px] tabular-nums text-ink-muted">
                        {feature.index}
                      </span>
                    </div>
                    <h3 className="text-[17px] font-medium leading-[1.3] tracking-[-0.01em] text-ink">
                      {feature.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-ink-secondary">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <div className="hairline-divider" aria-hidden="true" />

        {/* Pricing */}
        <PricingSection />

        <div className="hairline-divider" aria-hidden="true" />

        {/* Hardware & Architecture */}
        <section id="hardware" className="py-[68px] min-[960px]:py-24">
          <div className="site-container grid grid-cols-1 gap-9 min-[900px]:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] min-[900px]:items-start min-[900px]:gap-16">
            <div className="max-w-[600px] min-[900px]:sticky min-[900px]:top-24">
              <p className="mb-3 text-[13px] font-medium text-accent">Technical architecture</p>
              <h2 className="text-[clamp(28px,3.8vw,40px)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
                Enterprise hardware, hosted in Malaysia
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-ink-secondary">
                Isolated KVM virtual machines running on Xeon Platinum hardware with ZFS storage and
                1 daily best-effort backup.
              </p>
            </div>

            <dl className="border-t border-[var(--border)]">
              {HARDWARE_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1.5 border-b border-[var(--border)] py-[22px] min-[560px]:grid-cols-[160px_minmax(0,1fr)] min-[560px]:gap-6"
                >
                  <dt className="text-[13px] text-ink-muted">{spec.label}</dt>
                  <dd>
                    <strong
                      className={`mb-1 block text-[15px] font-medium text-ink ${spec.tabular ? "tabular-nums" : ""
                        }`}
                    >
                      {spec.title}
                    </strong>
                    <span className="text-[14px] leading-[1.55] text-ink-secondary">
                      {spec.description}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="hairline-divider" aria-hidden="true" />

        {/* Onboarding */}
        <section id="onboarding" className="section-fade py-[68px] min-[960px]:py-24">
          <div className="site-container">
            <div className="mx-auto max-w-[600px] text-center">
              <p className="mb-3 text-[13px] font-medium text-accent">How it works</p>
              <h2 className="text-[clamp(28px,3.8vw,40px)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
                From Google Form to root shell
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-ink-secondary">
                Submit your plan via Google Form and receive your server credentials directly on
                WhatsApp.
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {ONBOARDING_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="surface-card flex flex-col gap-2.5 rounded-[14px] border p-6"
                >
                  <span className="font-mono text-[12px] tabular-nums text-accent">{step.num}</span>
                  <h3 className="text-[15.5px] font-medium text-ink">{step.title}</h3>
                  <p className="text-[13.5px] leading-[1.55] text-ink-secondary">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="hairline-divider" aria-hidden="true" />

        {/* FAQ */}
        <FaqSection />

        {/* Final CTA */}
        <section className="pb-[68px] min-[960px]:pb-24">
          <div className="site-container">
            <div className="surface-cta flex flex-col items-center rounded-[18px] border px-6 py-11 text-center md:px-10 md:py-16">
              <h2 className="text-[clamp(26px,3.6vw,36px)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink">
                Ready to get started?
              </h2>
              <p className="mt-3 max-w-[48ch] text-[15px] text-ink-secondary">
                Pick your plan in our Google Form, and we&apos;ll send your login details on
                WhatsApp.
              </p>
              <div className="mt-7 flex w-full flex-col gap-3 min-[480px]:w-auto min-[480px]:flex-row">
                <a
                  href={SITE_CONFIG.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-light min-h-[46px] px-[22px]"
                >
                  <span>Purchase Now</span>
                  <ArrowUpRight className="h-[15px] w-[15px]" strokeWidth={1.9} />
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-ghost min-h-[46px] px-[22px]"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
