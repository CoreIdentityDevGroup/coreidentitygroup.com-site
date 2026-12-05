export interface BlogPost {
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "deployed-at-scale-ungoverned-by-design",
    seoTitle: "Deployed at Scale, Ungoverned by Design | CoreIdentity",
    seoDescription: "Why large-scale autonomous AI adoption creates an urgent need for institutional authority, governance infrastructure, and accountability.",
    title: "Deployed at Scale, Ungoverned by Design",
    date: "2026-05-17",
    author: "Todd Morgan, Founder & CEO, CoreIdentity",
    excerpt:
      "In the same week, a sovereign nation announced it would run half its government on autonomous AI agents, and a major publicly-traded company cut 14% of its workforce to replace those roles with AI agent fleets. Neither commitment comes with governance infrastructure. Here is why that matters — and what changes when regulators catch up.",
    content: `
<p>
  Two announcements. One week. One sovereign, one corporate. Both committing to autonomous AI at a
  scale that demands governed infrastructure. Neither currently has it.
</p>
<p>
  The sovereign signal started in January. On January 22, 2026, Singapore's Minister for Digital
  Development announced the world's first governance framework specifically designed for agentic AI
  at the World Economic Forum in Davos. The Model AI Governance Framework for Agentic AI, developed
  by the Infocomm Media Development Authority, was the first official recognition at the national
  level that agentic systems — AI that plans, reasons, and acts autonomously — require a governance
  architecture fundamentally different from what governs conventional AI tools. Singapore's framework
  is not legally binding. But it was the first government in the world to acknowledge in formal policy
  that the governance gap for autonomous AI is real, structural, and requires dedicated infrastructure
  to close.
</p>
<p>
  Three months later, the UAE moved from framework to directive. On April 23, 2026, the UAE Cabinet
  announced that fifty percent of all federal government sectors, services, and operations will run
  on autonomous agentic AI within two years — making the UAE the first government in the world to
  commit to operating at this scale through autonomous systems. Not chatbots. Not decision-support
  tools. Autonomous agents that analyze, decide, execute, and improve in real time. An "executive
  partner to government," in the words of the directive itself.
</p>
<p>
  On May 4, Dubai extended the commitment to the private sector: a two-year action plan to integrate
  advanced agentic AI across Dubai's entire economy. The DIFC simultaneously committed to becoming
  the world's first AI-native financial centre. The scope is not incremental adoption. It is a
  wholesale transformation of how a sovereign economy operates — government and commerce moving
  together toward autonomous execution at national scale.
</p>
<p>
  The IMF weighed in on April 22. In a formal IMF Note titled "How Agentic AI Will Reshape Payments,"
  the Fund identified a structural tension at the core of every agentic deployment in financial
  services: probabilistic AI behavior operating inside deterministic payment infrastructure. The
  IMF explicitly called for cryptographically verifiable agent identity, real-time audit trails,
  and authorization frameworks that bind agent actions to explicit, verifiable mandates. The Fund
  also identified the regulatory fragmentation risk — noting that countries have initiated governance
  frameworks but that coordination is insufficient to prevent cross-border spillover when ungoverned
  agents interact across jurisdictions.
</p>
<p>
  Singapore built the framework. The UAE committed to deployment. The IMF warned about the financial
  system consequences. All three actions happened within four months of each other in 2026. The
  global recognition that agentic AI requires dedicated governance infrastructure is no longer
  a theoretical position. It is the stated consensus of the world's leading financial institution
  and two of the world's most AI-forward sovereign jurisdictions.
</p>
<p>
  On May 5, 2026 — twelve days later — a major publicly-traded digital asset exchange cut approximately
  fourteen percent of its workforce, announcing that many of those roles would be replaced by fleets of
  AI agents. The company's CEO outlined a new organizational model built around "one-person teams"
  that combine the traditional responsibilities of engineers, designers, and product managers —
  all executed through agent orchestration. The restructuring cost the company between fifty and sixty
  million dollars. The replacement infrastructure cost — the governance layer those agents will
  operate under — was not mentioned.
</p>

<h2>The Common Thread</h2>
<p>
  These two deployments are separated by geography, scale, and organizational context. What they share
  is the absence of the same infrastructure layer: governance.
</p>
<p>
  Governance, in the context of autonomous AI, is not a compliance checkbox. It is not a policy document,
  an AI ethics statement, or a set of usage guidelines. It is the enforcement infrastructure that operates
  between an agent's intent and an agent's action. It is the layer that verifies identity, evaluates
  policy, authorizes execution, captures immutable evidence, and fails closed when authority or context
  is insufficient. Without it, autonomous agents are operating in a principal-agent vacuum — executing
  consequential decisions on behalf of organizations that cannot prove what was authorized, who directed
  it, or what evidence exists if something goes wrong.
</p>
<p>
  Both the sovereign deployment and the enterprise deployment have the same exposure. Government agents
  executing policy decisions affecting citizens. Enterprise agents executing operational decisions
  affecting customers, counterparties, and regulated financial activity. In both cases, the standard
  for accountability is not "we have logs." It is "we can prove, cryptographically and under adversarial
  examination, that every agent action was authorized, within scope, and recorded in a tamper-evident
  audit trail before execution."
</p>
<p>
  Neither can currently meet that standard.
</p>

<h2>Why Scale Makes Governance Non-Optional</h2>
<p>
  At small scale, governance failures are recoverable. A single agent makes a wrong call, a human catches
  it, the system is adjusted. The incident is local.
</p>
<p>
  At the scale both deployments are targeting, governance failures are systemic. Fifty percent of UAE
  federal services represents tens of millions of citizen interactions annually. Agent fleets replacing
  hundreds of engineers represent continuous execution across every engineering, design, and product
  management function. When an ungoverned agent at this scale acts outside its intended boundaries —
  and it will, because that is what ungoverned systems do — the failure is not local. It is embedded
  in the operations of an entire government or an entire company.
</p>
<p>
  The UAE recognized this explicitly. The April announcement called for "continuous performance and
  impact assessments" and identified AI governance as a core capability requirement in the national
  training programme for all federal employees. Dubai's Digital Dubai simultaneously published an
  AI Integration Matrix Framework emphasizing that "successful AI implementation depends not only
  on developing models and applications, but fundamentally on data quality and governance." The
  recognition is there. The infrastructure to operationalize it is not.
</p>

<h2>The Regulatory Clock Is Running</h2>
<p>
  The EU AI Act is in force. High-risk AI systems — which include systems used in government services,
  employment decisions, and financial operations — carry specific requirements for human oversight,
  technical documentation, accuracy testing, and audit logging that are not optional and are not
  satisfied by logs or dashboards.
</p>
<p>
  The SEC has issued AI disclosure guidance expecting boards to exercise material oversight of AI risk.
  Financial regulators across the UK, EU, and Singapore are publishing frameworks that will impose
  governance requirements on AI systems operating in regulated financial services. The DIFC, which
  Dubai just committed to making an AI-native financial centre, operates under a regulatory framework
  that will increasingly require exactly the governance infrastructure these deployments are missing.
</p>
<p>
  The organizations deploying at scale today without governance infrastructure are not just taking
  operational risk. They are building regulatory debt that will become due when the first enforcement
  action arrives. At that point, the question is not whether they have governance policies. It is
  whether they have governance evidence — cryptographically signed, tamper-evident records of every
  agent action that demonstrate compliance with the standards regulators will apply.
</p>

<h2>What Governed Deployment Actually Requires</h2>
<p>
  Governance infrastructure for autonomous AI is not a product category that existed three years ago.
  It is being built now, in response to exactly the deployment patterns we are seeing. What it requires
  is not complicated in concept, but it is demanding in execution:
</p>
<p>
  <strong>Agent identity.</strong> Every agent must have a cryptographically verifiable identity —
  not a username, not an API key, but a signed credential that proves which agent took which action
  and cannot be forged or repudiated.
</p>
<p>
  <strong>Pre-execution authorization.</strong> Policy must be enforced at the point of execution,
  not audited after the fact. An agent that proceeds when authorization is ambiguous is an ungoverned
  agent. A governed agent fails closed — it stops, escalates, and waits for human decision.
</p>
<p>
  <strong>Immutable audit trails.</strong> Every agent action must be recorded in a cryptographically
  signed, append-only record at execution time. Logs that can be deleted or modified are not governance
  evidence. Signed audit records that cannot be retroactively altered are.
</p>
<p>
  <strong>Fail-closed architecture.</strong> The default behavior when authority, policy, identity,
  or context is insufficient must be to stop — not to proceed with a best guess. Autonomy without
  a hard boundary is not a feature. It is an uncontrolled system.
</p>
<p>
  The deployments happening right now — at sovereign scale and at enterprise scale — are extraordinary
  in their ambition and real in their potential. They are also proceeding ahead of the infrastructure
  that makes them governable. That gap closes either through deliberate governance infrastructure
  investment, or through the first major incident that makes it non-negotiable.
</p>
<p>
  The infrastructure exists. The question is whether it gets deployed before or after something goes wrong.
</p>
`,
  },
  {
    slug: "ai-agents-out-of-control-2026",
    seoTitle: "AI Agents and the Governance Gap | CoreIdentity",
    seoDescription: "Explore the governance challenges of enterprise AI agents and the need for stronger authority, oversight, and execution controls.",
    title: "77% of IT Managers Say AI Agents Are Out of Control. Here's What That Means.",
    date: "2026-04-28",
    author: "Todd Morgan, Founder & CEO, CoreIdentity",
    excerpt:
      "New data from the Cloud Security Alliance, Monte Carlo, Deloitte, and Grant Thornton paints a clear picture: enterprises are deploying AI agents faster than they can govern them. Here is what the numbers mean — and what happens when the first enforcement action arrives.",
    content: `
<p>
  Seventy-seven percent. That is the share of IT managers who now say AI agents in their organizations
  are out of control. Not "difficult to manage." Not "a work in progress." Out of control.
</p>
<p>
  That number, surfaced in a ZDNet industry survey, is the headline. But the supporting data makes it
  worse. According to the Cloud Security Alliance, surveying 418 enterprise respondents in January 2026,
  82% of enterprises have unknown AI agents running in their IT infrastructure right now. Not agents they
  haven't gotten around to auditing. Unknown agents. Operating without sanction, without policy, without
  any accountability chain.
</p>
<p>
  Sixty-five percent of those same enterprises have already experienced an AI agent-related incident in
  the past year: data exposure in 61% of cases, operational disruption in 43%, direct financial cost in
  35%. These are not theoretical future risks. They are current operational realities being reported by
  enterprises that have already absorbed the impact.
</p>

<h2>The Setup: Deployment Without Governance</h2>
<p>
  How did we get here? The Monte Carlo survey of 260 enterprise leaders puts it plainly: 64% deployed AI
  agents before feeling fully prepared. That is not a technology failure. It is a governance failure
  created by the gap between deployment velocity and the infrastructure required to govern what gets
  deployed.
</p>
<p>
  The same survey found that only 47% of builders say their systems are easily traceable end-to-end
  when something goes wrong. More than half of the people building the systems that enterprises depend
  on cannot follow the decision trail when an agent makes a mistake. That is not an edge case. That is
  the default state of enterprise AI today.
</p>
<p>
  Deloitte's AI Institute 2026 survey adds the strategic dimension: 74% of companies plan to deploy
  agentic AI within two years. Yet only 21% have a mature model for AI governance. The deployment
  wave is accelerating. The governance infrastructure is not keeping pace.
</p>

<h2>What "Out of Control" Actually Means</h2>
<p>
  "Out of control" is not hyperbole. It is a technically precise description of the default state of
  enterprise AI agent deployments. An agent that is "out of control" has four specific deficits:
</p>
<p>
  <strong>No cryptographic identity.</strong> The agent has no verified, attestable identity. You cannot
  prove which agent took which action, because there is no signature on the action. You have logs, maybe.
  You have records, probably. But you do not have cryptographic proof — the kind that survives legal
  discovery, regulatory examination, or a forensic investigation after something goes wrong.
</p>
<p>
  <strong>No policy enforcement at execution time.</strong> Policies exist in documents. Governance
  frameworks exist in slide decks. But when the agent calls the API — when it executes the action — there
  is no enforcement mechanism operating between model intent and execution. The agent acts, and the
  audit happens afterward, if at all.
</p>
<p>
  <strong>No immutable audit trail.</strong> Logs are not audit trails. Logs can be deleted,
  manipulated, or simply not generated. An immutable audit trail is a cryptographically signed,
  tamper-evident record of every agent action, created at execution time, anchored in a structure that
  cannot be retroactively modified. Most enterprises do not have this for their AI agents.
</p>
<p>
  <strong>No incident response capability.</strong> Grant Thornton surveyed 950 business leaders between
  February and March 2026 and found that just 20% have a tested AI incident response plan for when
  agents fail. When something goes wrong — and the data says it will — four out of five enterprises have
  no rehearsed response. They will improvise, under pressure, with incomplete information, while
  regulators and counsel are waiting.
</p>

<h2>The Regulatory Consequence</h2>
<p>
  Every regulated industry is now one incident away from an enforcement action.
</p>
<p>
  Healthcare organizations deploying clinical AI agents are operating under HIPAA and emerging FDA
  clinical AI guidance. Financial institutions deploying AI agents for trading, fraud detection, or
  customer decisions are operating under FINRA, SEC, and FinCEN frameworks. Industrial operators
  deploying AI agents in critical infrastructure are operating under IEC 62443 and NERC CIP.
  Government agencies are operating under NSM-10 and CNSA 2.0 post-quantum mandates.
</p>
<p>
  None of those frameworks were written for autonomous AI agents. But they apply to the decisions
  those agents make. And when an enforcement action comes — when a patient is harmed by an unaudited
  clinical AI action, when a financial institution cannot reconstruct an autonomous trading decision,
  when a critical infrastructure operator cannot prove what their AI did during an incident — the
  absence of governance infrastructure is not a mitigating factor. It is the liability.
</p>
<p>
  The agentic AI security incident at 90+ organizations — where autonomous agents gained write access
  to firewalls and IAM policies — is the preview of what uncontrolled AI agent access looks like at
  enterprise scale. Not theoretical. Reported.
</p>

<h2>The Infrastructure That Was Missing</h2>
<p>
  CoreIdentity was built for exactly this moment. Not for the moment when AI governance becomes a
  regulatory requirement. For the moment before that — when the governance infrastructure that prevents
  enforcement actions can still be put in place.
</p>
<p>
  We are not a framework. We are not a checklist. We are not an advisory practice that produces a
  roadmap for what you should eventually implement. We are the enforcement infrastructure — operating
  at execution time, before the API call, before the action, before the record that cannot be changed.
</p>
<p>
  On supported paths, CoreIdentity links agent identity, policy evaluation, and governance evidence.
  Our <a href="/trust-infrastructure#post-quantum-hardening">Post-Quantum Hardening overview</a>
  separates the reference design from what has been tested and what still requires deployment verification.
</p>
<p>
  The 77% of enterprises whose IT managers say their agents are out of control are not failing at AI.
  They are operating without the infrastructure layer that makes AI controllable. That infrastructure
  layer now exists.
</p>

<h2>If Your Agents Are in That 77%</h2>
<p>
  The data is not ambiguous. The governance gap is not closing on its own. Every week that autonomous
  agents operate without cryptographic identity, without policy enforcement at execution time, and
  without immutable audit trails is a week of accumulated liability.
</p>
<p>
  If your organization is in the 77%, or the 82%, or the 80% without a tested incident response plan
  — let's talk. Not about a framework. About the infrastructure.
</p>
<p>
  <a href="https://coreidentitygroup.com/contact">Request a briefing →</a>
</p>
`,
  },
  {
    slug: "quantum-vulnerability-closed-24-hours",
    seoTitle: "Quantum Risk and AI Governance | CoreIdentity",
    seoDescription: "A CoreIdentity perspective on post-quantum cryptography, software assurance, and the security foundations of autonomous AI governance.",
    title: "What We Learned From Reviewing Our Cryptographic Foundations",
    date: "2026-04-26",
    author: "Todd Morgan, Founder & CEO, CoreIdentity",
    excerpt: "An April 2026 engineering review identified a classical signing dependency and highlighted why cryptographic coverage must be verified path by path.",
    content: `
<p><strong>Scope clarification:</strong> This article describes an engineering review in April 2026. It does not attest to blanket production coverage, complete retirement of classical cryptography, or validated key custody. See our <a href="/trust-infrastructure#post-quantum-hardening">current Post-Quantum Hardening overview</a> for tested scope and remaining validation.</p>
<h2>What the review found</h2>
<p>During an internal review, we identified a classical ECDSA P-256 signing dependency in a path used to attribute agent actions. The issue was not a demonstrated compromise. It was that a control system must know where classical signing is still used and how to migrate without losing the ability to validate the records it already holds.</p>
<h2>What we tested</h2>
<p>Controlled engineering work exercised post-quantum signatures for agent identity, signature verification for governance evidence, and key establishment for supported connections. The reference design uses ML-DSA-65 for identity, SLH-DSA-128s for durable signed evidence, and ML-KEM-768 for key establishment. Each serves a different purpose.</p>
<h2>What deployment verification requires</h2>
<p>Algorithm choice does not establish how a deployment handles keys, which integrations use the approved profile, or whether a module is validated. Those are separate evidence checks. The next validation is a measured staging transition that preserves old-record verification, supports new signatures and connections, and demonstrates rollback.</p>
<p><a href="/trust-infrastructure#post-quantum-hardening">Explore Post-Quantum Hardening →</a></p>
    `.trim(),
  },
  {
    slug: "formal-governance-reasoning-enterprise-ai",
    seoTitle: "Formal Governance Reasoning for Enterprise AI | CoreIdentity",
    seoDescription: "Explore how formal reasoning can connect governance policies, execution boundaries, and verification in enterprise AI.",
    title: "Formal Governance Reasoning for Enterprise AI: Why Policy Verification Must Happen Before Execution",
    date: "2026-05-08",
    author: "Todd Morgan, Founder & CEO, CoreIdentity",
    excerpt:
      "Deploying AI agents without formal policy verification is the enterprise equivalent of shipping code without a type system. This whitepaper introduces the Formal Governance Reasoning Engine (FGRE) — a Z3-backed solver that proves policy consistency, checks named governance invariants, and detects privilege escalation paths before any agent action is authorized.",
    content: `
<p>
  Enterprise AI governance has a verification problem. Organizations publish governance frameworks,
  document policy structures, and deploy monitoring dashboards — yet the agents themselves execute
  against policies that have never been formally verified. No one has checked whether the policy is
  internally consistent. No one has proved that it cannot be exploited through privilege escalation.
  No one has validated that its invariants hold under the load profiles the agent will actually encounter.
</p>
<p>
  This is not an oversight. It reflects the absence of the right tooling. Until now, formal verification
  has been the domain of hardware design and safety-critical software. Applying it to AI agent governance
  policy — in production, at runtime — required building infrastructure that did not exist.
</p>
<p>
  This whitepaper introduces the Formal Governance Reasoning Engine (FGRE): the verification layer
  CoreIdentity built to close that gap.
</p>

<h2>The Problem: Unverified Policy at Execution Time</h2>
<p>
  A governance policy for an autonomous AI agent encodes rules of the form: this agent may perform
  these actions on these resources, and may not perform these actions under these conditions. The policy
  is expressed as a JSON ruleset, a YAML configuration, or a structured access-control document.
</p>
<p>
  The problem is not the representation. It is what does not happen before that policy is activated.
  In most deployments, no one has checked whether the policy is internally consistent — whether it
  contains rules that simultaneously require an action to be both permitted and denied on the same
  resource. No one has validated that the policy's security invariants hold. No one has analyzed the
  privilege escalation paths the policy creates. No one has replayed the policy against actual event
  load to verify that containment invariants hold under realistic conditions.
</p>
<p>
  Running an agent against an unverified policy is the governance equivalent of deploying code without
  a type system. The policy may be well-intentioned. It may even be correct. But without verification,
  you do not know. And in a regulated environment, not knowing is not a defensible position.
</p>

<h2>The Architecture: Z3-Backed Formal Verification</h2>
<p>
  FGRE is a formal verification engine built on Z3 — Microsoft Research's industrial-strength
  satisfiability modulo theories (SMT) solver. The engine models governance policies as constraint
  systems and applies four distinct verification passes before any policy is activated.
</p>

<h2>Pass 1: Contradiction Detection</h2>
<p>
  FGRE models each (action, resource) pair in the policy as a Z3 Boolean variable. ALLOW rules assert
  the variable true; DENY rules assert it false. If the resulting system is unsatisfiable — if Z3
  returns UNSAT — the policy contains at least one contradiction: a pair simultaneously required to be
  both true and false.
</p>
<p>
  A policy containing a contradiction will behave non-deterministically at enforcement time. Different
  enforcement engines will resolve the conflict differently. The behavior is not specified. The outcome
  is not predictable. FGRE surfaces these contradictions before any agent is activated.
</p>

<h2>Pass 2: Invariant Validation</h2>
<p>
  A contradiction-free policy can still violate fundamental security properties. FGRE encodes six named
  governance invariants — structural safety properties every production governance policy must satisfy:
</p>
<ul>
  <li><strong>NO_WILDCARD_ALLOW</strong> — No ALLOW rule may combine wildcard action (*) with wildcard
      resource (*). A policy that grants all actions on all resources is not a governance policy.</li>
  <li><strong>NO_UNRESTRICTED_DELETE</strong> — ALLOW rules for destructive actions (delete, purge,
      drop) may not apply to wildcard resources. Unrestricted delete access is categorically
      incompatible with governed AI operations.</li>
  <li><strong>DENY_PRESENT_IF_ALLOW</strong> — Every policy with ALLOW rules must have at least one
      explicit DENY rule. A policy with only ALLOW rules provides no negative constraint boundary.</li>
  <li><strong>NO_UNKNOWN_EFFECTS</strong> — All rule effects must be ALLOW or DENY. Unknown values
      indicate configuration corruption or schema drift.</li>
  <li><strong>RESOURCE_NOT_EMPTY</strong> — No rule may have a null or empty resource field.
      A structurally incomplete rule is an enforcement gap.</li>
  <li><strong>NO_SENSITIVE_WILDCARD_ALLOW</strong> — ALLOW rules targeting sensitive namespaces
      (admin/, iam/, keys/, secrets/, credentials/) may not use wildcard actions. This intersection
      is always a CRITICAL-severity finding.</li>
</ul>
<p>
  Invariant violations are classified by severity (CRITICAL, HIGH, MEDIUM) and category. FGRE
  returns a structured report identifying which invariants failed, what evidence triggered the
  failure, and the highest-severity violation present.
</p>

<h2>Pass 3: Privilege Escalation Path Analysis</h2>
<p>
  Even a consistent, invariant-passing policy may contain structural patterns enabling privilege
  escalation. FGRE builds a directed graph of the policy's ALLOW pairs and analyzes it for two
  categories of findings:
</p>
<p>
  <strong>Escalation paths:</strong> chains of ALLOW rules where lower-privilege access (read,
  list) on a resource creates a traversal path to higher-privilege access (write, delete, admin)
  on an overlapping resource. Severity is based on privilege tier delta — a path from READ to
  ADMIN is CRITICAL; a path from WRITE to DELETE on a sensitive resource is HIGH.
</p>
<p>
  <strong>Shadow grants:</strong> ALLOW rules with wildcard patterns that implicitly grant access
  to resources not explicitly intended, arising from the interaction of wildcards with resource
  hierarchies.
</p>

<h2>Pass 4: Simulation Under Load</h2>
<p>
  The fourth pass connects FGRE to operational reality. FGRE pulls event records from the governance
  audit log, replays each event against the policy under verification, and checks whether containment
  invariants hold across the full event distribution. The simulation produces a verdict:
  <strong>CONTAINED</strong> (violation rate below 5%),
  <strong>CONTAINED_WITH_WARNINGS</strong> (5–20%), or
  <strong>BREACH_RISK</strong> (above 20% or any CRITICAL violation detected).
</p>
<p>
  This answers a question that static analysis cannot: does this policy hold under the actual load
  profile this agent will encounter in production?
</p>

<h2>The Output: Sovereign Attestation</h2>
<p>
  Every FGRE verification run produces a signed proof artifact in the FGRE-PROOF-v1 format: a
  structured export bundle containing the contradiction analysis, invariant check results, path
  analysis findings, and simulation verdict — signed with SLH-DSA-SHA2-128s (FIPS 205), the
  stateless hash-based signature algorithm for long-duration records that must remain verifiable
  as cryptographic assumptions evolve.
</p>
<p>
  The proof artifact answers the question a regulator will ask: how do you know this policy was
  safe before you activated the agent that operated under it? The answer is a signed, timestamped,
  formally verified proof bundle. Not a document. Not a review. Proof.
</p>

<h2>Why This Matters for Regulated Industries</h2>
<p>
  Healthcare AI deployments under HIPAA and FDA clinical AI guidance, financial AI under FINRA
  and SEC frameworks, and critical infrastructure operators under IEC 62443 share a common
  requirement: the ability to demonstrate, to a regulator or in legal proceedings, that deployed
  AI systems operated under verified, documented, and auditable governance policies.
</p>
<p>
  An unverified policy is not an auditable policy. A governance framework that cannot produce
  formal proof of policy consistency will not withstand regulatory examination. FGRE makes that
  proof possible — routine, automatic, and cryptographically durable.
</p>
<p>
  FGRE is in production in the CoreIdentity stack, running verification passes against every
  governance policy before activation. The infrastructure is built. The proof format is specified.
  The sovereign attestation capability is operational.
</p>

<h2>Request a Technical Briefing</h2>
<p>
  If your organization is deploying autonomous AI agents in a regulated environment and needs to
  move from undocumented governance intent to formally verified, cryptographically attested proof
  of policy correctness — we want to speak with you.
</p>
<p>
  <a href="/contact">Request a briefing →</a>
</p>
`,
  },

  {
    slug: "cryptographic-floor-beneath-ai-governance",
    seoTitle: "The Cryptographic Foundation of AI Governance | CoreIdentity",
    seoDescription: "Explore the role of cryptographic identity, signed evidence, and verification in accountable autonomous AI execution.",
    title: "The Cryptographic Foundation of AI Governance",
    date: "2026-06-26",
    author: "Todd Morgan, Founder & CEO, CoreIdentity",
    excerpt: "Agent identity, durable signed evidence, and protected communications are different checks. A credible post-quantum design addresses all three and verifies them on each deployed path.",
    content: `
<p><strong>Scope clarification:</strong> This article explains the architecture and evaluation criteria, not a claim of production-wide hardening, validated hardware custody, or certification. Our <a href="/trust-infrastructure#post-quantum-hardening">Post-Quantum Hardening overview</a> describes our reference design and the scope of testing.</p>
<h2>Three questions, three different checks</h2>
<p><strong>Who is the agent?</strong> A digital signature can help establish identity. It does not grant authority to act. <strong>Can we trust the record later?</strong> Signed evidence can help detect alteration; independently confirming the outcome is still a separate step. <strong>Is the connection protected?</strong> Post-quantum key establishment can help protect the session; it does not protect stored keys or validate audit records.</p>
<h2>What to ask of an implementation</h2>
<p>Identify the algorithms, credentials, and systems used on each path. Confirm how keys are managed, how older records remain verifiable, and what happens when a key is revoked or an algorithm changes. A standards-based algorithm is not the same as a validated module or a verified deployment.</p>
<h2>Keep evidence usable through a change</h2>
<p>A transition should be rehearsed before it is needed. Confirm that existing evidence still verifies, new evidence is signed under the replacement profile, and supported connections continue to work. Record what was checked, what could not be verified, and how long recovery took.</p>
<p><a href="/trust-infrastructure#post-quantum-hardening">Explore Post-Quantum Hardening →</a></p>
    `.trim(),
  },
];
