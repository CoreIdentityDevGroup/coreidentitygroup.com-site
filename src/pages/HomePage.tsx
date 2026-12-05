import { Link } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";

export default function HomePage() {
  return (
    <div className="cidg-platinum-home cidg-home-page">
      <Helmet>
        <title>CoreIdentity: Governed AI Operations</title>
        <meta name="description" content="CoreIdentity builds AI workforces that operate within the authority you grant, combining executive advisory and Trust Infrastructure for Autonomous Execution." />


      </Helmet>
      
      <section className="cidg-ecosystem-hero" aria-labelledby="cidg-platinum-title">
        <div className="cidg-ecosystem-hero-copy">
          <h1 id="cidg-platinum-title">CoreIdentity: Governed AI Operations</h1>
          <p className="cidg-ecosystem-lead">We build AI workforces that operate within the authority you grant.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/advisory/engage" className="cidg-platinum-primary">Talk to our advisory team <span aria-hidden="true">→</span></Link>
            <a href="#governed-workflow" className="font-semibold text-ink underline underline-offset-4">See a governed workflow <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div className="cidg-governed-path">
          <p className="cidg-governed-path-title">How governed work happens</p>
          <ol>
            <li><span aria-hidden="true">01</span><div><strong>Set the limits</strong><p>Decide what the agent can do and what people still approve.</p></div></li>
            <li><span aria-hidden="true">02</span><div><strong>Put the agent to work</strong><p>Check authority when the agent attempts an action.</p></div></li>
            <li><span aria-hidden="true">03</span><div><strong>Verify the outcome</strong><p>Confirm the result in the connected system when it can be verified.</p></div></li>
          </ol>
        </div>
      </section>
      <section className="cidg-platinum-shift cidg-journey cidg-brand-positioning" aria-labelledby="authority-title">
        <h2 id="authority-title">Delegating Work Doesn’t Delegate Authority</h2>
        <dl className="cidg-brand-pillars">
          <div><dt>What</dt><dd>We bring executive advisory, AI workforces, and Trust Infrastructure for Autonomous Execution together to deliver a complete AI operation that works with the systems you already use.</dd></div>
          <div><dt>Why</dt><dd>When agents act on your behalf, you’re still accountable for what they do. Approving an agent for use doesn’t authorize every action it might take.</dd></div>
          <div><dt>How</dt><dd>We help you decide which work to delegate, which decisions stay with people, and how to put those rules into effect before the workforce goes live.</dd></div>
        </dl>
        <p className="cidg-brand-close"><strong>You set the limits. We enforce them as your agents work and let you verify what they did under your authority.</strong></p>
      </section>
      <section id="governed-workflow" className="cidg-platinum-shift cidg-journey cidg-brand-workflow" aria-labelledby="workflow-title">
        <p className="cidg-platinum-kicker">Illustrative example · Not a customer deployment</p>
        <h2 id="workflow-title">An agent can route an invoice. It can’t pay it.</h2>
        <p className="cidg-journey-intro">A finance team wants invoices with missing information routed faster. Here’s how it could delegate that work without granting payment authority.</p>
        <ol className="cidg-brand-pillars cidg-workflow-steps">
          <li><p className="cidg-platinum-kicker">01 · Decide what to delegate</p><h3>Set the limits.</h3><p>Allow the agent to send an incomplete invoice to a reviewer. Keep payment approval and changes to supplier bank details with people.</p></li>
          <li><p className="cidg-platinum-kicker">02 · Govern each action</p><h3>Allow the route. Stop the payment.</h3><p>The authorization check allows the review task. If the agent tries to release a payment through the governed workflow, the check denies it.</p></li>
          <li><p className="cidg-platinum-kicker">03 · Verify the result</p><h3>Check the business system.</h3><p>A separate read confirms the review task exists in the work queue. If a supported system can’t confirm the result, it stays unverified.</p></li>
        </ol>
      </section>
      <section className="cidg-platinum-ecosystem" aria-labelledby="start-title">
        <div>
          <p className="cidg-platinum-kicker">First engagement</p>
          <h2 id="start-title">Start with one workflow.</h2>
          <p>We map how the work happens today, identify what can be delegated, and agree on the permissions, connected systems, and evidence the team needs before a pilot. Integration and deployment scope are confirmed for that workflow.</p>
          <Link to="/advisory/readiness">See what the readiness review covers →</Link>
        </div>
        <div className="cidg-journey-support">
          <h3>Go deeper when you’re ready</h3>
          <p><Link to="/trust-infrastructure">Trust Infrastructure for Autonomous Execution →</Link></p>
          <p><Link to="/smartnation-ai">AI workforce design →</Link></p>
          <p><Link to="/governance/regulated">Industry workflow examples →</Link></p>
        </div>
      </section>
      {/* NVIDIA_INCEPTION_MEMBERSHIP_202610 */}
      <section className="cidg-inception-membership" aria-labelledby="nvidia-inception-title">
        <div className="cidg-inception-badge-frame">
          <img
            src="/images/partners/nvidia-inception-program-member-cropped-v2.png"
            alt="NVIDIA Inception Program member badge"
            width="1875"
            height="689"
            loading="lazy"
          />
        </div>
        <div className="cidg-inception-copy">
          <p className="cidg-platinum-kicker">NVIDIA Inception Program Member</p>
          <h2 id="nvidia-inception-title">Advancing Trustworthy Autonomous AI Infrastructure.</h2>
          <p>CoreIdentity Development Group Inc. is a member of the NVIDIA Inception program. Through the program, we gain access to developer resources, technical training, preferred technology offerings, and opportunities across NVIDIA’s startup ecosystem as we continue advancing infrastructure for governable, accountable, and provable autonomous AI execution.</p>
          <p className="cidg-inception-legal">© 2025 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered trademarks of NVIDIA Corporation in the U.S. and other countries.</p>
        </div>
      </section>
      <section className="cidg-platinum-closing">
        <p className="cidg-platinum-kicker">Humans lead. Machines execute. Governance protects both.</p>
        <h2>Delegate Execution. Never Surrender Control.</h2>
        <p>Start with your institution’s priorities. Build the workforce and governance required to advance them.</p>
        <Link to="/advisory/engage" className="cidg-platinum-primary">Begin an Institutional Conversation</Link>
      </section>
    </div>
  );
}
