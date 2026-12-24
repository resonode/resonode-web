function safeHttpsUrl(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" ? parsed.toString() : fallback;
  } catch {
    return fallback;
  }
}

export const SITE_CONFIG = {
  brandName: "ResoNode",
  legalName: "ResoNode Enterprise",
  registrationNo: "202603129714",
  location: "Malaysia",
  siteUrl: safeHttpsUrl(process.env.NEXT_PUBLIC_SITE_URL, "https://www.resonode.net").replace(
    /\/$/,
    ""
  ),
  sshEndpoint: "ssh user@resonode.net",
  contactPhone: "+601116502294",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "hello@resonode.net",

  // Replace with your live Google Form & WhatsApp URLs (or set in .env.local)
  googleFormUrl: safeHttpsUrl(
    process.env.NEXT_PUBLIC_GOOGLE_FORM_URL,
    "https://docs.google.com/forms/d/e/1FAIpQLSckWci2Yhp87IscI1r9aIYrxhcZZScZURXSLYthhf_JtVBudQ/viewform?usp=send_form"
  ),
  whatsappUrl: safeHttpsUrl(
    process.env.NEXT_PUBLIC_WHATSAPP_URL,
    "https://wa.me/601116502294"
  ),

  // Social media profiles
  instagramUrl: "https://www.instagram.com/resonode.vps",
  linkedinUrl: "https://www.linkedin.com/company/resonode/",

  // Optional: If using a full "/viewform" Google Form URL, fill entry IDs below
  // so clicking a plan card pre-selects Edition and Duration automatically.
  formPrefillEntries: {
    edition: "", // e.g. "entry.123456789"
    plan: "", // e.g. "entry.987654321"
  },
} as const;

export function getOrderFormUrl(editionLabel?: string, planDuration?: string): string {
  const { edition, plan } = SITE_CONFIG.formPrefillEntries;
  if (!edition && !plan) return SITE_CONFIG.googleFormUrl;

  try {
    const url = new URL(SITE_CONFIG.googleFormUrl);
    if (url.protocol !== "https:") return SITE_CONFIG.googleFormUrl;
    url.searchParams.set("usp", "pp_url");
    if (edition && editionLabel) url.searchParams.set(edition, editionLabel);
    if (plan && planDuration) url.searchParams.set(plan, planDuration);
    return url.toString();
  } catch {
    return SITE_CONFIG.googleFormUrl;
  }
}
