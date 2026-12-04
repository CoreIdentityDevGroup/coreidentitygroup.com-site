// CIDG_GOOGLE_COMPLIANCE_ABOUT_v1
import React from "react";
import { Card, PageTitle, SectionTitle, Eyebrow } from "../components/ui";
import { Helmet } from "react-helmet-async";

/**
 * AboutPage (About Us)
 * Google Compliance Sprint — Gap 4: Team & Organizational Depth
 * Establishes: Mission, Vision, corporate structure, leadership credentials,
 * autonomous agent operations, and infrastructure partner ecosystem.
 */
// CIDG_CONTENT_ALIGNMENT_V730_R9
export function AboutPage() {
  return (
    <div className="space-y-10">
      <Helmet>
        <title>About | CoreIdentity</title>
        <meta name="description" content="See how CoreIdentity combines executive advisory, AI workforces, and Trust Infrastructure for Autonomous Execution." />
      </Helmet>

      {/* Header */}
      <div className="space-y-3">
        <Eyebrow>COREIDENTITY</Eyebrow>
        <PageTitle>About Us</PageTitle>
        <p className="text-white/70 max-w-3xl leading-relaxed">
          CoreIdentity builds AI workforces that operate within the authority institutions grant. We bring executive advisory, workforce design, and Trust Infrastructure for Autonomous Execution together so institutions can delegate work without surrendering control.
        </p>
      </div>

      {/* Mission */}
      <section className="space-y-5">
        <SectionTitle>Our Mission</SectionTitle>
        <Card>
          <p className="text-white/85 leading-relaxed">
            Our mission is to help institutions put autonomous agents to work while keeping people accountable for what agents are allowed to do and what they actually do.
          </p>
        </Card>
      </section>

      {/* Vision */}
      <section className="space-y-5">
        <SectionTitle>Our Vision</SectionTitle>
        <Card>
          <p className="text-white/85 leading-relaxed">
            An autonomous era in which institutions can expand machine execution without surrendering
            human authority, institutional accountability, or control. Governance must operate
            continuously through execution, not remain upstream from it.
          </p>
        </Card>
      </section>

      <section className="space-y-5">
        <SectionTitle>How We Work</SectionTitle>
        <Card>
          <p className="text-white/75 leading-relaxed">
            We start with the workflow and its business objective. Then we determine what an agent can do, what needs human approval, and what evidence will establish the outcome. Implementation depends on the system connections and controls validated for that workflow.
          </p>
        </Card>
      </section>

      {/* Autonomous Operations */}
      <section className="space-y-5">
        <SectionTitle>Autonomous Operations</SectionTitle>
        <Card>
          <p className="text-white/75 leading-relaxed">
            Our internal agent workflows inform how we design for enterprise use. An internal test or demonstration is not evidence that a customer workflow is live or that the same controls apply to every system.
          </p>
        </Card>
      </section>
</div>
  );
}
