import { Link } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";
import InstitutionalVisual from "../components/InstitutionalVisual";

// ECOSYSTEM_JOURNEY_20260909
const journey = [
  { title: "Establish direction and accountability", owner: "Executive AI Governance", text: "Start with institutional objectives, AI readiness, risk, decision rights, and accountable leadership. Define what should be delegated and what must remain under human control.", to: "/advisory/executive-ai-governance", link: "Explore Executive AI Governance" },
  { title: "Identify and evaluate the opportunity", owner: "Governed Autonomous Transformation", text: "Identify valuable workflows, document the current operating baseline, and evaluate readiness and economics. Make assumptions, delivery costs, and expected value explicit before committing to a solution.", to: "/advisory", link: "Explore the transformation practice" },
  { title: "Design the workforce", owner: "SmartNation AI Workforce", text: "Match required capabilities with catalog candidates. Compose versioned Workforce Packs, validate suitability with evidence, and assign human owners for judgment, exceptions, and oversight.", to: "/smartnation-ai", link: "Explore SmartNation AI" },
  { title: "Establish authority and controls", owner: "Trust Infrastructure", text: "Define identity, delegated authority, policy boundaries, approvals, escalation, and evidence requirements. Carry those requirements into the operating environment before authorizing deployment.", to: "/trust-infrastructure", link: "Explore Trust Infrastructure" },
  { title: "Deploy within approved boundaries", owner: "Implementation · Governed execution", text: "Connect the selected workforce to the institution’s systems and workflows. Validate the required operating integrations and controls, record deployment evidence, and maintain accountable human oversight.", to: "/advisory/governance-implementation", link: "Explore implementation" },
  { title: "Assure, measure, and improve", owner: "Ongoing governance · Institutional Assurance", text: "Review control evidence and recorded operating outcomes. Compare results with the business case, address exceptions, and renew or revise authority and workforce design as conditions change.", to: "/assurance", link: "Explore Institutional Assurance" },
] as const;

export default function HomePage() {
  return (
    <div className="cidg-platinum-home cidg-home-page">
      <Helmet>
        <title>CoreIdentity: Governed AI Operations</title>
        <meta name="description" content="CoreIdentity builds AI workforces that operate within the authority you grant, combining executive advisory and Trust Infrastructure for Autonomous Execution." />


      </Helmet>
      {/* ADVISORY_FIRST_HERO_20260909 */}
      <section className="cidg-ecosystem-hero" aria-labelledby="cidg-platinum-title">
        <div className="cidg-ecosystem-hero-copy">
          <p className="cidg-ecosystem-eyebrow">CoreIdentity · Making Autonomy Trustworthy</p>
          <h1 id="cidg-platinum-title">CoreIdentity: <br />Governed AI Operations</h1>
          <p className="cidg-ecosystem-lead">We build AI workforces that operate within the authority you grant.</p>
          <Link to="/advisory/engage" className="cidg-platinum-primary">Talk to our advisory team <span aria-hidden="true">→</span></Link>
        </div>
        <div className="cidg-ecosystem-hero-art">
          <InstitutionalVisual src="/images/visuals/trust-infrastructure-3d.webp" alt="The institutional control foundation supporting CoreIdentity’s transformation journey." className="cidg-ecosystem-hero-image" priority />
          <p>Executive direction.<br />Workforce capability.<br />Institutional control.</p>
        </div>
        <ol className="cidg-ecosystem-path" aria-label="The ecosystem journey">
          {['Executive advisory', 'Opportunity & workforce design', 'Trust Infrastructure & deployment', 'Assurance & improvement'].map((label, index) => <li key={label}><span>0{index + 1}</span>{label}</li>)}
        </ol>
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
      <section className="cidg-platinum-shift cidg-journey" aria-labelledby="journey-title">
        <p className="cidg-platinum-kicker">Governed Autonomous Transformation</p>
        <h2 id="journey-title">Follow the work from advisory to accountable execution.</h2>
        <p className="cidg-journey-intro">Begin with executive advisory. Establish the business case, compose the workforce, and put authority and controls in place before deployment. Continue with oversight and evidence as the workforce operates. Each stage informs the next; governance remains active throughout.</p>
        <ol className="cidg-journey-grid">
          {journey.map((step, index) => <li key={step.title}>
            <span className="cidg-journey-number" aria-hidden="true">0{index + 1}</span>
            <p className="cidg-journey-owner">{step.owner}</p>
            <h3>{step.title}</h3><p>{step.text}</p>
            <Link to={step.to}>{step.link} <span aria-hidden="true">→</span></Link>
          </li>)}
        </ol>
        <p className="cidg-journey-feedback">Evidence closes the loop: operating results inform the next assessment, workforce design, and authorization decision. Projected value becomes an observed outcome only when supported by measured evidence.</p>
      </section>
      <section className="cidg-platinum-ecosystem" aria-labelledby="ecosystem-foundation-title">
        <div>
          <p className="cidg-platinum-kicker">The foundation supporting the journey</p>
          <h2 id="ecosystem-foundation-title">Put institutional direction into practice.</h2>
          <p>Trust Infrastructure for Autonomous Execution is the foundation for establishing, delegating, constraining, exercising, verifying, and preserving authority. Autonomous Execution Governance (AEG) provides the doctrine for governing execution in motion. The Institutional Chain of Legitimacy connects institutional authority, delegated action, evidence, and accountability.</p>
          <Link to="/trust-infrastructure">Understand the foundation →</Link>
        </div>
        <div className="cidg-journey-support">
          <h3>Carry evidence back to leadership</h3>
          <p><strong>Executive advisory</strong> helps leadership use operating evidence to reassess priorities, accountability, and the next phase of transformation.</p>
          <p><strong>SmartNation AI</strong> supports workforce composition as requirements change. Our transformation practice compares recorded outcomes with the original business case to guide the next phase of work.</p>
          <p><strong>Implementation and ongoing governance</strong> connect workforce capabilities with your institution’s systems, operating requirements, and accountable leadership.</p>
          <p><strong>CoreIdentity governance</strong> establishes authority and control requirements. Deployment depends on the relevant operating integrations; a catalog selection or approved business case alone does not constitute a live deployment.</p>
          <Link to="/about">Explore CoreIdentity →</Link>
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
