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

      <section className="cidg-framework-behaviors scroll-mt-28" id="post-quantum-hardening" aria-labelledby="post-quantum-hardening-title">
        <p className="cidg-framework-kicker">Cryptographic assurance</p>
        <h2 id="post-quantum-hardening-title">Post-Quantum Hardening</h2>
        <p>When an AI agent acts for an organization, the organization needs to trust the agent’s identity, the evidence it leaves behind, and the connection carrying the data. Trust Infrastructure for Autonomous Execution addresses each of those separately. It uses post-quantum cryptography on conventional hardware, not quantum computing.</p>
        <dl className="cidg-framework-definition-list">
          <div><dt>Agent identity</dt><dd>ML-DSA-65 (FIPS 204) is the reference design for signing and verifying agent identities. A valid signature identifies the signer; authorization still determines what the agent may do.</dd></div>
          <div><dt>Governance evidence</dt><dd>SLH-DSA-128s (FIPS 205) is the reference design for signing retained governance evidence so alterations can be detected. A signature protects the record’s integrity; it does not establish that the action succeeded.</dd></div>
          <div><dt>Protected communications</dt><dd>ML-KEM-768 (FIPS 203) is the reference design for establishing shared keys used to protect data in transit on supported connections. It does not sign records or determine how keys are stored.</dd></div>
        </dl>
        <h3>What we have tested</h3>
        <p>Controlled engineering tests have exercised agent identity signatures, signed evidence verification, and post-quantum key establishment. Those tests do not establish which cryptographic protections are active in a particular customer deployment or whether any cryptographic module is validated. We confirm coverage and key custody for each environment before making those claims.</p>
        <h3>Changing algorithms without losing the evidence</h3>
        <p>Cryptographic agility means being able to change an approved algorithm or key without interrupting the governed workflow or losing the ability to verify older records. Our next validation step is a measured staging rehearsal: verify evidence before and after the change, confirm supported connections continue to work, and demonstrate a safe rollback. See <a className="font-semibold underline underline-offset-4" href="https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final">NIST’s guidance on cryptographic agility</a>.</p>
        <p><a className="font-semibold underline underline-offset-4" href="https://csrc.nist.gov/Projects/post-quantum-cryptography">Read NIST’s post-quantum cryptography guidance</a></p>
      </section>

      <section className="cidg-framework-next">
        <p>Trust Infrastructure carries institutional governance through execution. Institutional Intelligence enables the institution to understand what is occurring within that governed environment.</p>
        <Link to="/intelligence">Explore Institutional Intelligence →</Link>
      </section>
    </div>
  );
}
