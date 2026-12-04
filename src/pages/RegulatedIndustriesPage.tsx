import { Helmet } from "react-helmet-async";
import { Link } from "@tanstack/react-router";
import { marketWorkflows, type MarketWorkflowKey } from "../data/marketWorkflows";

export function RegulatedIndustriesPage() {
  return (
    <div className="space-y-12">
      <Helmet><title>Regulated Industries AI Governance | CoreIdentity</title><meta name="description" content="Explore governed AI workflow examples for organizations that operate under privacy, security, and industry requirements." /></Helmet>
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Governed AI Operations · Markets</p>
        <h1 className="font-serif text-display-xl md:text-display-2xl tracking-tight text-ink">Governed AI for organizations that answer to clear rules.</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-secondary">When your business must follow laws, regulations, or contractual requirements, delegating work does not move that responsibility to an agent. We start by identifying the rules that apply to a specific workflow, what the agent can do, and what your team must be able to check.</p>
      </header>
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Illustrative industry workflows">
        {(Object.keys(marketWorkflows) as MarketWorkflowKey[]).map((key) => (
          <Link key={key} to={`/governance/${key}`} className="cidg-card flex h-full flex-col rounded-2xl border border-line cidg-readable-card p-6 transition hover:border-accent/40">
            <h2 className="font-serif text-xl text-ink">{marketWorkflows[key].name}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">{marketWorkflows[key].task}</p>
            <span className="mt-4 text-sm font-medium text-accent">See an example →</span>
          </Link>
        ))}
      </section>
      <section className="rounded-3xl border border-accent/20 bg-accent/5 p-8 text-center">
        <h2 className="font-serif text-display-md text-ink">Start with one workflow.</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-ink-secondary">These examples are illustrative. We confirm applicable requirements, system access, and oversight with your team. An engagement does not confer regulatory approval or certification.</p>
        <Link to="/advisory/engage" className="mt-6 inline-flex rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-carbon">Talk to our advisory team</Link>
      </section>
    </div>
  );
}

export default RegulatedIndustriesPage;
