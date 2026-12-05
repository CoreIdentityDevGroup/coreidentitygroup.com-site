import { Helmet } from "react-helmet-async";
import { SectionHead, InfoCard, InstitutionalCTA, PlatinumProof } from "../components/institutional";

// Platform Architecture — the technical overview for CTOs and security
// evaluators. Describes the three institutional architecture layers at a
// summary level; internal implementation is not named here, consistent
// with the rest of the site.

const ARCHITECTURE_SUMMARY = [
  { name: "Execution Integrity", to: "/execution-integrity", desc: "Connect requests on governed paths to the agent and the authority it relied on." },
  { name: "Verification at Scale", to: "/verification-at-scale", desc: "Test specified policy cases before activation and record runtime authorization decisions." },
  { name: "Sovereign Assurance", to: "/sovereign-assurance", desc: "Trace scoped delegations and define how supported paths deny or escalate when authority changes." },
];

const TIMELINE: { phase: string; title: string; detail: string }[] = [
  { phase: "Foundation", title: "Identity & authorization", detail: "A verifiable identity and a deterministic, fail-closed authorization boundary were established first — nothing else in the architecture is meaningful without this." },
  { phase: "Enforcement", title: "Policy, orchestration & evidence", detail: "Policy enforcement and governed coordination are designed to record the authorization decision and the evidence available for the action." },
  { phase: "Verification", title: "Policy verification", detail: "Verify selected policy properties and test in-scope, out-of-scope, and revoked requests before relying on a governed workflow." },
  { phase: "Hardening", title: "Post-Quantum Hardening", detail: "See how we approach agent identity, signed governance evidence, and protected communications, and what we have tested." },
  { phase: "Scale", title: "Governed connectivity & consensus", detail: "Confirm approved connection points and supported tools. If an action cannot be mediated, disclose the visibility gap rather than representing it as controlled." },
];

export function PlatformPage() {
  return (
    <div className="space-y-14">
      <Helmet>
        <title>Platform Architecture | CoreIdentity</title>
        <meta
          name="description"
          content="Explore the CoreIdentity governance architecture for identity, delegated authority, execution controls, evidence, and institutional accountability."
        />

      </Helmet>

      <section className="pt-4 md:pt-8">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Platform Architecture
        </div>
        <h1 className="mt-4 font-serif text-display-xl tracking-tight text-[#151d2a] md:text-display-2xl">
          How authority becomes an execution control
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#465365] md:text-xl">
          Trust Infrastructure for Autonomous Execution carries the authority an institution grants into the workflow. For supported actions routed through its controls, it checks the agent, the requested action and the current grant before execution. The authorization decision and the outcome are separate records.
        </p>
      </section>

      <section>
        <SectionHead
          eyebrow="The architecture"
          title="Three views of execution assurance"
          intro="These views describe how identity, policy verification, and delegated authority support actions routed through the governed path."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {ARCHITECTURE_SUMMARY.map((l) => (
            <a
              key={l.name}
              href={l.to}
              className="block rounded-2xl border border-[rgba(21,29,42,0.13)] bg-white p-6 shadow-[0_1px_2px_rgba(21,29,42,0.04)] transition hover:border-accent/40 hover:shadow-[0_8px_24px_rgba(21,29,42,0.08)]"
            >
              <h3 className="font-serif text-lg text-[#151d2a]">{l.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#465365]">{l.desc}</p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <SectionHead
          eyebrow="How authority is decided"
          title="Reasoning is decoupled from authorization"
          intro="An agent can reason freely about what it wants to do. Whether it is allowed to do it is decided separately, deterministically, and cannot be overridden by the model's own confidence."
        />
        <div className="grid items-stretch gap-4 md:grid-cols-3">
          <InfoCard title="Reasoning">
            A model or agent proposes an action. CoreIdentity evaluates supported requests routed through the authorization boundary. It does not enforce actions that bypass that boundary.
          </InfoCard>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-accent/30 bg-accent/5 p-6 text-center">
            <div className="font-serif text-lg text-accent">Authorization</div>
            <div className="mt-1 text-xs text-[#465365]">Current authority checked before execution</div>
            <div className="mt-3 rounded-full border border-accent/30 px-3 py-1 text-xs text-accent">deterministic · fail-closed</div>
          </div>
          <InfoCard title="Execution">
            A supported integration executes a request only after the required authorization checks pass. Where the destination supplies corroborating evidence, verification checks the result there. A tool reporting success does not establish that the work happened.
          </InfoCard>
        </div>
      </section>

      <section>
        <SectionHead title="What a pilot can establish" intro="Evaluate a specific workflow and its operating evidence before broadening scope." />
        <PlatinumProof />
      </section>

      <section>
        <SectionHead
          eyebrow="Architecture design"
          title="How the controls fit together"
          intro="Each part has a separate job. Which controls can be relied on depends on the chosen workflow, connected systems, and evidence available in that environment."
        />
        <ol className="space-y-4">
          {TIMELINE.map((t, i) => (
            <li key={t.phase} className="flex gap-4 rounded-2xl border border-[rgba(21,29,42,0.13)] bg-white p-5">
              <div className="tabular-figures shrink-0 font-serif text-2xl text-accent">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E6C66]">{t.phase}</div>
                <div className="font-serif text-lg text-[#151d2a]">{t.title}</div>
                <p className="mt-1 text-sm leading-relaxed text-[#465365]">{t.detail}</p>
                {t.phase === "Hardening" && <a className="mt-2 inline-block text-sm font-semibold text-[#1555D6] underline underline-offset-4" href="/trust-infrastructure#post-quantum-hardening">Explore Post-Quantum Hardening →</a>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <InstitutionalCTA />
    </div>
  );
}

export default PlatformPage;
