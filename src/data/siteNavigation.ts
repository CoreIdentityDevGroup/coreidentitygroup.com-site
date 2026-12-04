export type NavigationItem = {
  to: string;
  label: string;
  description?: string;
};

export type NavigationGroup = {
  label: string;
  items: readonly NavigationItem[];
  columns?: 1 | 2;
};

export const NAVIGATION_GROUPS: readonly NavigationGroup[] = [
  {
    label: "Solutions",
    items: [
      { to: "/advisory", label: "Executive advisory" },
      { to: "/smartnation-ai", label: "AI workforces" },
      { to: "/markets-we-serve", label: "Markets we serve" },
      { to: "/governance/regulated", label: "Industry examples" },
    ],
  },
  {
    label: "How it works",
    items: [
      { to: "/governance-console", label: "Illustrative Governance Console" },
      { to: "/trust-infrastructure", label: "Trust Infrastructure" },
      { to: "/platform", label: "Governance architecture" },
      { to: "/advisory/readiness", label: "First engagement" },
    ],
  },
  {
    label: "Resources",
    items: [
      { to: "/resources", label: "Resources overview" },
      { to: "/blog", label: "Insights" },
      { to: "/faq", label: "FAQ" },
    ],
  },
  {
    label: "Company",
    items: [
      { to: "/about", label: "About CoreIdentity" },
      { to: "/leadership", label: "Leadership" },
      { to: "/portfolio", label: "Portfolio" },
    ],
  },
] as const;

export const FOOTER_NAVIGATION_GROUPS: readonly NavigationGroup[] = [
  {
    label: "Company",
    items: [
      { to: "/about", label: "About" },
      { to: "/leadership", label: "Leadership" },
      { to: "/portfolio", label: "Portfolio" },
      { to: "/contact", label: "Contact" },
      { to: "/blog", label: "Insights" },
      { to: "/resources", label: "Resources" },
      { to: "/faq", label: "FAQ" },
    ],
  },
  {
    label: "Advisory",
    items: [
      { to: "/advisory", label: "Advisory overview" },
      { to: "/advisory/executive-ai-governance", label: "Executive AI Governance" },
      { to: "/advisory/fractional-ai-governance", label: "Fractional AI Governance Office" },
      { to: "/advisory/engage", label: "Engage Advisory" },
    ],
  },
  {
    label: "Capabilities",
    items: [
      { to: "/smartnation-ai", label: "SmartNation AI Workforce" },
      { to: "/trust-infrastructure", label: "Trust Infrastructure" },
      { to: "/governance-ecosystem", label: "Governance Ecosystem" },
      { to: "/platform", label: "Governance Architecture" },
      { to: "/governance-console", label: "Governance Console" },
    ],
  },
  {
    label: "Markets",
    items: [
      { to: "/markets-we-serve", label: "Markets We Serve" },
      { to: "/governance/regulated", label: "Regulated Industries" },
      { to: "/governance/sovereign", label: "Sovereign Nations" },
    ],
  },
] as const;
