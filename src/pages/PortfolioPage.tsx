import { Link } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";
import { SectionHead } from "../components/institutional";

// Portfolio — two tiers: the governance infrastructure (primary positioning,
// the four assurance layers) and the commercial products that demonstrate the
// platform's capability in market (secondary, capability proof).

type LayerEntry = { id: string; to: string; title: string; body: string };
const LAYERS: LayerEntry[] = [
  {
    id: "execution-integrity",
    to: "/execution-integrity",
    title: "Execution Integrity",
    body: "Connect actions on governed paths to the agent, its authority, and the evidence available for the outcome.",
  },
  {
    id: "verification-at-scale",
    to: "/verification-at-scale",
    title: "Verification at Scale",
    body: "Test specified policy behavior before activation and evaluate supported requests against current authority at runtime.",
  },
  {
    id: "sovereign-assurance",
    to: "/sovereign-assurance",
    title: "Sovereign Assurance",
    body: "Trace scoped delegations and define where a supported workflow must deny, hold, or escalate.",
  },
];

type Product = { name: string; tag: string; body: string; href?: string; external?: boolean };
const PRODUCTS: Product[] = [
  {
    name: "SmartNation AI",
    tag: "Governed digital labor",
    href: "/smartnation-ai",
    body: "A catalog of workforce capabilities and building blocks for designing governed workflows. Catalog entries do not establish production deployment, measured results, or certification.",
  },
  {
    name: "CoreG PCM",
    tag: "Private capital markets",
    body: "Prior private capital markets work illustrates governed deal intake, asset pipeline, and compliance-screening workflows. This describes the scope of that work, not current production availability.",
  },
];

export function PortfolioPage() {
  return (
    <div className="space-y-14">
      <Helmet>
        <title>Portfolio | CoreIdentity</title>
        <meta
          name="description"
          content="Explore the CoreIdentity portfolio spanning executive AI governance, workforce intelligence, and Trust Infrastructure."
        />
      </Helmet>

      <section className="pt-4 md:pt-8">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          CoreIdentity
        </div>
        <h1 className="mt-4 font-serif text-display-xl tracking-tight text-ink md:text-display-2xl">
          Portfolio
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-secondary md:text-xl">
          CoreIdentity brings executive advisory, AI workforces, and Trust Infrastructure for Autonomous Execution together. Explore the architecture, workforce capabilities, and examples of how they apply to specific workflows.
        </p>
      </section>

      {/* 1 — Governance Infrastructure */}
      <section>
        <SectionHead
          eyebrow="Primary positioning"
          title="Trust Infrastructure for Autonomous Execution"
          intro="Three views of execution assurance. The architecture overview shows how these controls work together on governed paths."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {LAYERS.map((l, index) => (
            <Link
              key={l.id}
              to={l.to}
              className="cidg-card flex flex-col rounded-2xl border border-line cidg-readable-card p-6 transition hover:border-accent/40"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/30 bg-accent/5 font-serif text-lg text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-serif text-xl text-ink">{l.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{l.body}</p>
              <span className="mt-4 text-sm font-medium text-accent">View layer →</span>
            </Link>
          ))}
        </div>
        <div className="mt-4">
          <Link to="/platform" className="text-sm font-medium text-accent hover:text-accent-strong">
            See the complete platform architecture →
          </Link>
        </div>
      </section>

      {/* 2 — Commercial Products */}
      <section>
        <SectionHead
          eyebrow="Workforce and use cases"
          title="Portfolio Examples"
          intro="Workforce capabilities and examples that show where the architecture applies. Deployment scope and evidence are specific to each engagement."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <div key={p.name} className="cidg-card rounded-2xl border border-line cidg-readable-card p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-accent">{p.tag}</div>
              <h3 className="mt-2 font-serif text-xl text-ink">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{p.body}</p>
              {p.href ? (
                p.external ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-sm font-medium text-accent hover:text-accent-strong"
                  >
                    {p.name} →
                  </a>
                ) : (
                  <Link to={p.href} className="mt-4 inline-flex text-sm font-medium text-accent hover:text-accent-strong">
                    {p.name} →
                  </Link>
                )
              ) : (
                <span className="mt-4 inline-flex items-center gap-2 text-xs text-ink-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Prior work
                </span>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
