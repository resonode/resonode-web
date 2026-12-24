export type EditionKey = "cli" | "gui";

export interface Plan {
  id: string;
  duration: string;
  priceLabel: string;
  specs: string[];
  vcpu: string;
  ram: string;
  storage: string;
  subdomains: string;
  popular: boolean;
}

export interface Edition {
  label: string;
  heading: string;
  subtitle: string;
  plans: Plan[];
}

/* Pricing & specs matched directly to ResoNode's current pricing sheet. */
export const EDITIONS: Record<EditionKey, Edition> = {
  cli: {
    label: "CLI Edition",
    heading: "Linux (Ubuntu) - CLI Edition",
    subtitle: "Pay for what you use, with absolutely no subscription traps.",
    plans: [
      {
        id: "cli-1m",
        duration: "1-Month",
        priceLabel: "RM 7.50",
        vcpu: "2 vCPU Core",
        ram: "4 GB RAM",
        storage: "50 GB NVMe SSD",
        subdomains: "1 Free Subdomain",
        specs: [
          "2 vCPU Core",
          "4 GB RAM",
          "50 GB NVMe SSD",
          "Unmetered Bandwidth",
          "1 Free Subdomain",
        ],
        popular: false,
      },
      {
        id: "cli-6m",
        duration: "6-Month",
        priceLabel: "RM 37.50",
        vcpu: "2 vCPU Core",
        ram: "4 GB RAM",
        storage: "50 GB NVMe SSD",
        subdomains: "2 Free Subdomains",
        specs: [
          "2 vCPU Core",
          "4 GB RAM",
          "50 GB NVMe SSD",
          "Unmetered Bandwidth",
          "2 Free Subdomains",
        ],
        popular: true,
      },
      {
        id: "cli-1y",
        duration: "1-Year",
        priceLabel: "RM 75.00",
        vcpu: "2 vCPU Core",
        ram: "4 GB RAM",
        storage: "60 GB NVMe SSD",
        subdomains: "3-5 Free Subdomains",
        specs: [
          "2 vCPU Core",
          "4 GB RAM",
          "60 GB NVMe SSD",
          "Unmetered Bandwidth",
          "3-5 Free Subdomains",
        ],
        popular: false,
      },
    ],
  },
  gui: {
    label: "GUI Edition",
    heading: "Linux (Ubuntu) - GUI Edition",
    subtitle: "Pay for what you use, with absolutely no subscription traps.",
    plans: [
      {
        id: "gui-1m",
        duration: "1-Month",
        priceLabel: "RM 10",
        vcpu: "4 vCPU Core",
        ram: "12 GB RAM",
        storage: "50 GB NVMe SSD",
        subdomains: "1 Free Subdomain",
        specs: [
          "4 vCPU Core",
          "12 GB RAM",
          "50 GB NVMe SSD",
          "Unmetered Bandwidth",
          "1 Free Subdomain",
        ],
        popular: false,
      },
      {
        id: "gui-6m",
        duration: "6-Month",
        priceLabel: "RM 50",
        vcpu: "4 vCPU Core",
        ram: "12 GB RAM",
        storage: "60 GB NVMe SSD",
        subdomains: "2 Free Subdomains",
        specs: [
          "4 vCPU Core",
          "12 GB RAM",
          "60 GB NVMe SSD",
          "Unmetered Bandwidth",
          "2 Free Subdomains",
        ],
        popular: true,
      },
      {
        id: "gui-1y",
        duration: "1-Year",
        priceLabel: "RM 100",
        vcpu: "4 vCPU Core",
        ram: "12 GB RAM",
        storage: "100 GB NVMe SSD",
        subdomains: "3-5 Free Subdomains",
        specs: [
          "4 vCPU Core",
          "12 GB RAM",
          "100 GB NVMe SSD",
          "Unmetered Bandwidth",
          "3-5 Free Subdomains",
        ],
        popular: false,
      },
    ],
  },
};

export const HERO_METRICS = [
  { label: "Starting price", value: "RM 7.50 / mo", tabular: true },
  { label: "Compute host", value: "Xeon Platinum", tabular: false },
  { label: "Provisioning", value: "10–60 min", tabular: false },
  { label: "Availability", value: "99.5% SLA", tabular: true },
] as const;

export const FEATURES = [
  {
    index: "01",
    icon: "globe",
    title: "Publicly reachable for grading and demos",
    description:
      "Make your systems publicly accessible from anywhere via the internet for seamless grading and demonstrations",
  },
  {
    index: "02",
    icon: "terminal",
    title: "Ready for real development stacks",
    description:
      "Perfect for hosting Web Applications, Data Analytics engines, IoT backends, APIs, and automated workflows (such as n8n)",
  },
  {
    index: "03",
    icon: "shield",
    title: "Custom routing and reverse proxy",
    description:
      "Can be configured as a custom reverse proxy or private routing environment to secure your architecture",
  },
  {
    index: "04",
    icon: "server",
    title: "Zero 24/7 local hardware overhead",
    description:
      "Eliminate the need to keep a physical local machine running 24/7 to host your services (zero hardware overhead)",
  },
] as const;

export const HARDWARE_SPECS = [
  {
    label: "Compute engine",
    title: "Intel Enterprise Xeon Platinum",
    description: "28-core processor for steady CPU performance across your projects.",
    tabular: false,
  },
  {
    label: "Memory & storage",
    title: "DDR4 ECC RAM & NVMe SSD in ZFS",
    description: "Server-grade ECC memory paired with fast NVMe SSD storage on ZFS.",
    tabular: false,
  },
  {
    label: "Virtualization",
    title: "Proxmox VE & Cloud-Init",
    description: "Isolated KVM virtual machines with custom firewall rules.",
    tabular: false,
  },
  {
    label: "Network & edge",
    title: "Dedicated fiber & edge DNS",
    description: "High-speed fiber connection with edge DNS and dynamic public IPv4.",
    tabular: false,
  },
  {
    label: "Availability",
    title: "99.5% target uptime",
    description: "24/7 target availability with upgrades available when you need more resources.",
    tabular: true,
  },
  {
    label: "Backups & support",
    title: "1 daily backup (best-effort)",
    description:
      "Daily ZFS + ZSTD snapshot while active, plus direct WhatsApp support during business hours.",
    tabular: false,
  },
] as const;

export const ONBOARDING_STEPS = [
  {
    num: "01",
    title: "Submit Order",
    description: "Pick CLI or GUI in our Google Form.",
  },
  {
    num: "02",
    title: "VPS Setup",
    description: "We deploy your VPS within 10 minutes to 1 hour.",
  },
  {
    num: "03",
    title: "WhatsApp Handover",
    description:
      "We send your SSH or RDP login details on WhatsApp. Message the same chat anytime you need help.",
  },
  {
    num: "04",
    title: "Monitor & Upgrade",
    description:
      "We keep an eye on usage and can upgrade your server specs when you need more room.",
  },
] as const;

export const FAQS = [
  {
    q: "How do I purchase a VPS?",
    a: "Click any Purchase button to open our Google Form, choose your plan, fill-in your details, pay the total cost, and submit the form. We'll confirm the payment in Ringgit Malaysia, only then we will start setting up your VPS. No credit card needed.",
  },
  {
    q: "How long does setup take?",
    a: "Usually between 10 minutes and 1 hour. Once your VPS is ready, we will send your SSH or RDP login details straight to your WhatsApp.",
  },
  {
    q: "CLI Edition vs GUI Edition — which should I pick?",
    a: "Pick CLI (Ubuntu Server LTS) if you're comfortable using SSH for web apps, APIs, Docker, IoT projects, or n8n. Pick GUI (Ubuntu Desktop 26.04) if you want a normal desktop screen experience over RDP/VNC.",
  },
  {
    q: "Are there hidden bandwidth fees or auto-renewals?",
    a: "No. Prices are flat in Ringgit Malaysia with unmetered bandwidth and no automatic renewals (no subscribtion traps).",
  },
  {
    q: "Are backups and upgrades included?",
    a: "We aim to keep 1 daily best-effort backup (ZFS + ZSTD) while your VPS is active, though we still recommend keeping your own copy. If you renew within 7 days after expiry, we can restore from the latest backup. Spec upgrades are available anytime via WhatsApp.",
  },
] as const;
