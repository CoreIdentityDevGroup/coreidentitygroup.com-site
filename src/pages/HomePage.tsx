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
          <h1 id="cidg-platinum-title">Governed AI Operations</h1>
          <p className="cidg-ecosystem-lead">We build AI workforces that operate within the authority you grant.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/advisory/engage" className="cidg-platinum-primary">Talk to our advisory team <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <section id="governed-workflow" className="cidg-governed-path" aria-label="Governed workflow">
          <p className="cidg-governed-path-title">How governed work happens</p>
          <ol>
            <li><span aria-hidden="true">01</span><div><strong>Set the limits</strong><p>Choose what agents can do and which decisions still need human approval.</p></div></li>
            <li><span aria-hidden="true">02</span><div><strong>Govern the action</strong><p>Check each action against the authority granted before it goes through.</p></div></li>
            <li><span aria-hidden="true">03</span><div><strong>Verify the outcome</strong><p>Verify the result in the connected system when it can be confirmed. Otherwise, mark it unverified.</p></div></li>
          </ol>
        </section>
      </section>
      <section className="cidg-home-security" aria-labelledby="home-security-title">
        <div>
          <p className="cidg-platinum-kicker">Security &amp; Assurance</p>
          <h2 id="home-security-title">Security for AI that acts.</h2>
        </div>
        <div>
          <p>CoreIdentity verifies agent identity, checks permission before governed actions go through, and signs audit evidence so changes can be detected. Post-quantum cryptography helps protect agent credentials, selected records, and exchanged data.</p>
          <Link to="/trust-infrastructure" hash="security-assurance">Explore Security &amp; Assurance <span aria-hidden="true">→</span></Link>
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
