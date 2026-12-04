import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";
import { SectionHead } from "../components/institutional";

function FAQCard({ q, children }: { q: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-[rgba(21,29,42,0.13)] bg-white p-6 shadow-[0_1px_2px_rgba(21,29,42,0.04)]">
      <h3 className="mb-3 font-serif text-lg text-[#151d2a]">{q}</h3>
      <div className="text-sm leading-relaxed text-[#465365]">{children}</div>
    </div>
  );
}

export function FAQPage() {
  return (
    <div className="space-y-10">
      <Helmet>
        <title>Frequently Asked Questions | CoreIdentity</title>
        <meta
          name="description"
          content="Answers about Governed AI Operations, delegated authority, what CoreIdentity can enforce, and how outcomes are verified."
        />
      </Helmet>

      <section className="pt-4 md:pt-8">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          CoreIdentity
        </div>
        <h1 className="mt-4 font-serif text-display-xl tracking-tight text-[#151d2a] md:text-display-2xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#465365]">
          Practical answers about Governed AI Operations, the limits you set for agents, and what can be verified when they act.
        </p>
      </section>

      <div className="grid gap-5">
        <FAQCard q="What is Trust Infrastructure for Autonomous Execution?">
          It puts the authority you grant into effect as agents work. On supported paths, CoreIdentity evaluates the request against current authority before execution. It keeps the authorization decision separate from the tool’s response and checks the destination for independent evidence where available.
        </FAQCard>

        <FAQCard q="What is CoreIdentity's institutional architecture?">
          <div className="space-y-2">
            <p>Three views describe how execution assurance works within Trust Infrastructure:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <Link to="/execution-integrity" className="text-accent hover:text-accent-strong">Execution Integrity</Link>{" "}
                connects governed requests to the requesting agent and the current grant.
              </li>
              <li>
                <Link to="/verification-at-scale" className="text-accent hover:text-accent-strong">Verification at Scale</Link>{" "}
                tests defined policy behavior before activation and checks current authority when a supported action is requested.
              </li>
              <li>
                <Link to="/sovereign-assurance" className="text-accent hover:text-accent-strong">Sovereign Assurance</Link>{" "}
                traces delegated authority across supported connections and defines when to deny, hold, or escalate.
              </li>
            </ul>
            <p>
              The{" "}
              <Link to="/platform" className="text-accent hover:text-accent-strong">platform architecture</Link>{" "}
              page ties them together for technical evaluators.
            </p>
          </div>
        </FAQCard>

        <FAQCard q="What does governance-first mean in practice?">
          <div className="space-y-3">
            <p>
              The rules and evidence requirements exist before automation is allowed to run. The
              system must answer: who authorized this, what policy applies, what data was used, what
              happened, and how do we prove it.
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Policy and decision rights are explicit before execution.</li>
              <li>Approvals are traceable and logged.</li>
              <li>Outputs are attributable and reviewable.</li>
              <li>Without required authority, a governed request cannot proceed. The agreed policy defines when to escalate.</li>
            </ul>
          </div>
        </FAQCard>

        <FAQCard q="What is fail-closed, and why do you emphasize it?">
          Fail-closed means a governed request does not proceed if it cannot pass the required checks. A request may be denied or held for human review under the agreed policy. That control applies to actions routed through the supported enforcement path.
        </FAQCard>

        <FAQCard q="How does enforcement work at runtime?">
          When a supported request reaches the authorization boundary, CoreIdentity checks the agent, requested action, target, and current grant. Missing, expired, or withdrawn authority prevents the governed request from proceeding. This is{" "}
          <Link to="/verification-at-scale" className="text-accent hover:text-accent-strong">Verification at Scale</Link> in practice.
        </FAQCard>

        <FAQCard q="Is CoreIdentity certified or independently validated?">
          Control mapping, internal testing, independent assessment, and certification are different things. CoreIdentity can help teams identify applicable requirements and evaluate controls for a specific workflow. That work does not confer certification, regulatory approval, or a guarantee of compliance.
        </FAQCard>

        <FAQCard q="What if the agent says it succeeded, but the system disagrees?">
          An authorization decision tells you what was allowed. A tool response tells you what it reported. Neither replaces evidence from the system where the action was supposed to occur. Where that evidence is missing or conflicts, we leave the outcome unverified.
        </FAQCard>

        <FAQCard q="Can you govern actions on any system?">
          No. We agree on what is covered before deployment. Some integrations can enforce a decision before an action proceeds; others provide monitoring only. If an action is not observable, we do not represent it as monitored or enforced.
        </FAQCard>

        <FAQCard q="Are you replacing human positions?">
          No. CoreIdentity's posture is augmentation — removing friction, waste, and cognitive
          overload so human talent operates at a higher level. We explicitly avoid automating
          decisions requiring ethics, accountability, empathy, or human judgment. Human authority is
          preserved at every critical decision point.
        </FAQCard>

        <FAQCard q="What does an engagement look like?">
          We follow a controlled assessment-to-pilot-to-production pathway with explicit scope
          boundaries, success metrics, evidence requirements, escalation triggers, and termination
          thresholds. If a workflow cannot be governed safely under enforcement constraints, it is
          deferred rather than forced. Start with a{" "}
          <Link to="/advisory/engage" className="text-accent hover:text-accent-strong">conversation with our advisory team</Link>.
        </FAQCard>
      </div>

      <SectionHead title="Still have questions?" />
      <div>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
