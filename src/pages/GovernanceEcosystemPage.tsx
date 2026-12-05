import { Link } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";

// CIDG_CONTENT_ALIGNMENT_V730_R6
export function GovernanceEcosystemPage() {
  return (
    <div className="cidg-framework-page cidg-governance-page cidg-governance-fullbleed">
      <Helmet>
        <title>The Governance Ecosystem | CoreIdentity</title>
        <meta
          name="description"
          content="How Trust Infrastructure for Autonomous Execution, Autonomous Execution Governance, and the Institutional Chain of Legitimacy support Governed AI Operations."
        />
      </Helmet>

      <section className="cidg-framework-hero cidg-governance-hero-grid">
        <div className="cidg-governance-hero-copy">
        <p className="cidg-framework-kicker">Governed AI Operations · Architecture</p>
        <h1>Architecture, doctrine, and legitimacy operating as one institutional system.</h1>
        <p className="cidg-framework-lead">
          A CoreIdentity engagement connects advisory, AI workforce design, and Trust Infrastructure for Autonomous Execution. Autonomous Execution Governance defines how authority applies at the point of action. The Institutional Chain of Legitimacy links that authority to the action and the evidence available to verify it.
        </p>
        </div>

        <aside className="cidg-brand-diagram" aria-label="Governance Ecosystem, architecture and outcome">
          <p className="cidg-brand-diagram-kicker">Architecture</p>
          <dl>
            <div><dt>Trust Infrastructure for Autonomous Execution</dt><dd>Carries institutional authority and its limits into the work.</dd></div>
            <div><dt>Autonomous Execution Governance</dt><dd>Applies authority at the point an agent attempts to act.</dd></div>
            <div><dt>Institutional Chain of Legitimacy</dt><dd>Links the authority granted, the action taken and the evidence available to verify it.</dd></div>
          </dl>
        </aside>
      </section>

      {/* CIDG_V716B_ECOSYSTEM_INTERPRETATION */}
      <section className="cidg-ecosystem-interpretation">
        <p className="cidg-framework-kicker">Institutional Continuity</p>
        <h2>Governance That Persists Through Execution</h2>
        <p>
          The Governance Ecosystem is not a collection of disconnected controls. It is a continuous
          institutional architecture that carries authority from governance intent into autonomous execution.
        </p>
        <p>
          Trust Infrastructure carries institutional authority and governance requirements into execution through
          Governance, Institutional Intelligence, Institutional Assurance, and Institutional Trust. Autonomous
          Execution Governance governs execution in motion. The Institutional Chain of Legitimacy maintains
          continuity between institutional authority, delegated execution, evidence, and accountability.
        </p>
        <p>
          This is the design for keeping execution accountable. A customer deployment depends on the workflows, integrations, controls, and evidence verified for that environment.
        </p>
        <p className="cidg-ecosystem-principle">
          <strong>Authority is established. Execution is governed. Assurance is continuous. Trust becomes verifiable.</strong>
        </p>
      </section>


      <section className="cidg-framework-next">
        <p>Return to the Foundation</p>
        <Link to="/trust-infrastructure">Trust Infrastructure →</Link>
      </section>
    </div>
  );
}
