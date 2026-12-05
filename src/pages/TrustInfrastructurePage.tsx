import { Link } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";

// CIDG_CONTENT_ALIGNMENT_V730_R9
export function TrustInfrastructurePage() {
  return (
    <div className="cidg-framework-page cidg-framework-expanded">
      <Helmet>
        <title>Trust Infrastructure for Autonomous Execution | CoreIdentity</title>
        <meta name="description" content="Explore Trust Infrastructure for establishing, delegating, constraining, and verifying institutional authority throughout autonomous execution." />
      </Helmet>

      <section className="cidg-framework-hero">
        <p className="cidg-framework-kicker">Foundation</p>
        <h1>Trust Infrastructure for Autonomous Execution</h1>
        <p className="cidg-framework-lead">The institutional foundation for governed autonomous execution.</p>
        <p className="cidg-framework-support">As autonomous systems move from generating information to making decisions and executing actions, institutions require infrastructure capable of governing not only the technology, but the authority under which it operates.</p>
        <p className="cidg-framework-support">CoreIdentity defines Trust Infrastructure as the operational institutional foundation through which authority can be established, delegated, constrained, exercised, verified, and preserved throughout autonomous execution.</p>
        <p className="cidg-framework-doctrine">Delegate Execution. Never Surrender Control.</p>
      </section>

      <section className="cidg-framework-statement">
        <p className="cidg-framework-kicker">The delegation problem</p>
        <h2>Autonomous execution changes what institutions must govern.</h2>
        <p>Traditional infrastructure was designed to govern users, applications, data, transactions, and systems. Autonomous execution introduces something materially different: machines exercising delegated institutional authority.</p>
        <blockquote className="cidg-framework-question">What is the system authorized to do, on whose authority, under what conditions, within what boundaries, and how does the institution remain in control throughout execution?</blockquote>
        <p>This is where Trust Infrastructure begins.</p>
      </section>

      <section className="cidg-framework-architecture">
        <p className="cidg-framework-kicker">Authority must travel with execution</p>
        <h2>Governance cannot remain upstream from the action.</h2>
        <div className="cidg-framework-flow cidg-framework-flow--five" aria-label="Institutional Authority to Accountability">
          {["Institutional Authority", "Delegation", "Governed Execution", "Verification", "Accountability"].map((item, index) => (
            <div className="cidg-framework-flow-step" key={item}>
              <strong>{item}</strong>
              {index < 4 ? <span aria-hidden="true">→</span> : null}
            </div>
          ))}
        </div>
        <p>Institutional authority and its constraints must remain connected to execution. Governance therefore has to operate through the execution lifecycle—not only through policy, approvals, or retrospective review.</p>
      </section>

      <div className="cidg-brand-diagram cidg-brand-diagram-wide" aria-label="Four functions of Trust Infrastructure">
        <p className="cidg-brand-diagram-kicker">Four functions, one connection to authority</p>
        <dl>
          <div><dt>Governance</dt><dd>Sets authority and limits.</dd></div>
          <div><dt>Intelligence</dt><dd>Provides the context to apply them.</dd></div>
          <div><dt>Assurance</dt><dd>Evaluates the evidence.</dd></div>
          <div><dt>Trust</dt><dd>Keeps the work connected to accountable authority.</dd></div>
        </dl>
      </div>

      <section className="cidg-framework-behaviors">
        <p className="cidg-framework-kicker">Four interconnected institutional functions</p>
        <h2>Trust Infrastructure operates through four interconnected institutional functions.</h2>
        <p><strong>Institutional Intelligence</strong> — Establishes institutional context, identity, policy, obligations, risk, and operational awareness.</p>
        <p><strong>Governance</strong> — Establishes authority, determines policy, sets boundaries, and governs autonomous execution.</p>
        <p><strong>Institutional Assurance</strong> — Evaluates control and performance evidence so the institution can review whether a governed workflow remains within its approved scope.</p>
        <p><strong>Institutional Trust</strong> — Establishes verifiable confidence that authority, control, oversight, and accountability are maintained throughout governed execution.</p>
        <p className="cidg-framework-kicker">Designed around institutional control</p>
        <h2>Trust Infrastructure establishes governance behavior, not a catalog of components.</h2>
        <dl className="cidg-framework-definition-list">
          <div><dt>Authority</dt><dd>Establish legitimate institutional authority.</dd></div>
          <div><dt>Delegation</dt><dd>Define what authority autonomous systems may exercise.</dd></div>
          <div><dt>Boundaries</dt><dd>Establish conditions, permissions, prohibitions, and escalation requirements.</dd></div>
          <div><dt>Enforcement</dt><dd>Maintain those requirements during execution.</dd></div>
          <div><dt>Evidence</dt><dd>Preserve attributable evidence of material actions.</dd></div>
          <div><dt>Accountability</dt><dd>Maintain the connection between autonomous execution and responsible institutional authority.</dd></div>
        </dl>
      </section>

      <section className="cidg-framework-behaviors">
        <h2>An authorization decision is not proof of an outcome.</h2>
        <p>On a supported path, the authorization decision records whether the agent was allowed to act. The tool response records what the tool reported. If the connected system can independently confirm the result, that confirmation is captured separately. If it cannot, the outcome remains unverified.</p>
      </section>

      <section className="cidg-framework-behaviors scroll-mt-28" id="security-assurance" aria-labelledby="security-assurance-title">
        <p className="cidg-framework-kicker">Security &amp; Assurance</p>
        <h2 id="security-assurance-title">Security for AI that acts.</h2>
        <p>Knowing which agent is acting is not the same as knowing what it is allowed to do. CoreIdentity’s Trust Infrastructure keeps identity, authorization, and evidence separate so organizations can delegate work while retaining control.</p>
        <dl className="cidg-framework-definition-list">
          <div><dt>Agent identity</dt><dd>Signed agent certificates let connected services verify an agent’s identity. A credential identifies the agent; it does not grant permission to act.</dd></div>
          <div><dt>Authorization before action</dt><dd>The Semantic Authorization Layer checks proposed actions on governed workflows against the authority the organization granted. Permissions can be limited by action, resource, and time. Actions outside those limits are blocked or routed for human review, and operators can revoke authority to prevent further governed actions.</dd></div>
          <div><dt>Audit evidence</dt><dd>CoreIdentity distinguishes the authority granted, the action taken, and the outcome confirmed by the connected system. Signed audit roots make changes to the records they cover detectable.</dd></div>
        </dl>
      </section>

      <section className="cidg-framework-behaviors scroll-mt-28" id="post-quantum-hardening" aria-labelledby="post-quantum-hardening-title">
        <p className="cidg-framework-kicker">Cryptographic assurance</p>
        <h2 id="post-quantum-hardening-title">Post-Quantum Hardening</h2>
        <p>CoreIdentity implements three post-quantum protections in software: ML-DSA-65 for agent certificates and signed audit roots, SLH-DSA-128s for signing selected catalog records, and ML-KEM-768 for establishing keys used to protect exchanged data.</p>
        <p>CoreIdentity designs for changes in keys and algorithms without losing the ability to read and verify historical records.</p>
      </section>

      <section className="cidg-framework-next">
        <p>Trust Infrastructure carries institutional governance through execution. Institutional Intelligence enables the institution to understand what is occurring within that governed environment.</p>
        <Link to="/intelligence">Explore Institutional Intelligence →</Link>
      </section>
    </div>
  );
}
