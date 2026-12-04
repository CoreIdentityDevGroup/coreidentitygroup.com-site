import { Helmet } from "react-helmet-async";
import { Link } from "@tanstack/react-router";
import { marketWorkflows, type MarketWorkflowKey } from "../data/marketWorkflows";

export default function MarketWorkflowPage({ market }: { market: MarketWorkflowKey }) {
  const item = marketWorkflows[market];
  return (
    <div className="space-y-12">
      <Helmet><title>{item.name} AI Governance | CoreIdentity</title><meta name="description" content={item.title + " See how a scoped, governed AI workflow could work for " + item.name + "."} /></Helmet>
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Governed AI Operations · {item.name}</p>
        <h1 className="font-serif text-display-xl md:text-display-2xl tracking-tight leading-tight text-ink">{item.title}</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-secondary">CoreIdentity combines executive advisory, AI workforces, and Trust Infrastructure for Autonomous Execution. We start with the work you want to delegate and the authority your institution chooses to grant.</p>
      </header>
      <section className="rounded-3xl border border-line bg-carbon-panel p-6 md:p-8" aria-labelledby="market-example">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Illustrative workflow · Not a customer deployment</p>
        <h2 className="mt-2 font-serif text-display-md text-ink" id="market-example">{item.task}</h2>
        <dl className="mt-6 grid gap-5 md:grid-cols-2">
          <div><dt className="font-semibold text-ink">What the agent may do</dt><dd className="mt-2 leading-relaxed text-ink-secondary">{item.limit}</dd></div>
          <div><dt className="font-semibold text-ink">What an owner can verify</dt><dd className="mt-2 leading-relaxed text-ink-secondary">{item.evidence}</dd></div>
        </dl>
      </section>
      <section className="space-y-3">
        <h2 className="font-serif text-display-md text-ink">What we review with your team</h2>
        <p className="max-w-3xl leading-relaxed text-ink-secondary">{item.priority} We agree on which actions require review, which systems are in scope, and what evidence needs to be available before deployment.</p>
        <p className="max-w-3xl leading-relaxed text-ink-secondary">Enforcement applies to supported actions routed through the agreed controls. Requirements and integrations are confirmed for each engagement. A CoreIdentity assessment is not a certification, accreditation, or legal determination.</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link to="/advisory/engage" className="inline-flex rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-carbon">Talk to our advisory team</Link>
          <Link to="/governance-console" className="inline-flex rounded-xl border border-line px-5 py-2.5 text-sm font-medium text-ink">Explore the illustrative console</Link>
        </div>
      </section>
    </div>
  );
}
