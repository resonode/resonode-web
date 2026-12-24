export interface TermClause {
  num: string;
  title: string;
  body: string;
  remedy?: string;
}

export const TERMS_LAST_UPDATED = "December 24, 2026";

export const TERMS_CLAUSES: TermClause[] = [
  {
    num: "01",
    title: "Root Access & Docker",
    body: "The VPS will be provided with full root access; however, the customer is responsible for their VPS security and everything they install or run on it. The VPS is also Docker-compatible; however, the customer needs to set it up themselves.",
  },
  {
    num: "02",
    title: "Public IP Address & DNS",
    body: "The public IPv4 address of the VPS is dynamic and may change at any time (currently every week). The VPS will use Google's static public DNS resolver.",
  },
  {
    num: "03",
    title: "Availability",
    body: "We aim to keep the VPS available 24/7 but do not guarantee uninterrupted service. Planned maintenance will be announced in advance where practicable. Downtime caused by maintenance, upstream power, network or hardware failure, attacks, force majeure, or the customer's own configuration is not a breach of these terms.",
    remedy:
      "Remedy: If unplanned downtime exceeds 6 consecutive hours (as measured by our monitoring), we will extend the expiry date by the length of the outage if the customer asks within 7 days. This is the customer's only remedy for downtime; no refunds or other compensation are given.",
  },
  {
    num: "04",
    title: "Expiry",
    body: "We will try to send a WhatsApp reminder before the expiry date, but the customer is responsible for tracking it, and a missed reminder does not extend the term. To renew the existing VPS, submit the renewal Google Form (link in the reminder) and pay the fee before the expiry date.",
  },
  {
    num: "05",
    title: "Backup",
    body: "We aim to back up the VPS daily and keep 1 daily backup while the VPS is active. Backups are best-effort, are not guaranteed to be complete or restorable, and do not replace the customer's own backups. Restore requests can be made via WhatsApp. If the customer renews within 7 days after the expiry date, we will restore the VPS from the latest backup. After that, or if the service ends for any other reason, the VPS and all backups will be PERMANENTLY DELETED and cannot be recovered, except where the law requires us to keep data.",
  },
];
