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
        <meta name="description" content="Learn how CoreIdentity connects Trust Infrastructure, executive AI governance, and autonomous execution while preserving institutional control." />
      </Helmet>

      {/* Header */}
      <div className="space-y-3">
        <Eyebrow>COREIDENTITY DEVELOPMENT GROUP</Eyebrow>
        <PageTitle>About Us</PageTitle>
        <p className="text-white/70 max-w-3xl leading-relaxed">
          CoreIdentity Development Group Inc. is the architect of the Governance Ecosystem for the
          Autonomous Era. We build the Trust Infrastructure that enables institutions to embrace
          autonomous execution while preserving authority, accountability, trust, and control.
        </p>
      </div>

      {/* Mission */}
      <section className="space-y-5">
        <SectionTitle>Our Mission</SectionTitle>
        <Card>
          <p className="text-white/85 leading-relaxed">
            Our mission is to establish Trust Infrastructure as foundational infrastructure for the
            Autonomous Era—enabling institutions worldwide to increase autonomy without surrendering control.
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
            CoreIdentity brings executive advisory, AI workforces, and Trust Infrastructure for Autonomous Execution together. Our advisory work helps leaders decide what they can delegate. Our technology puts those decisions into practice in the workflows they choose to govern.
          </p>
        </Card>
      </section>

      {/* Autonomous Operations */}
      <section className="space-y-5">
        <SectionTitle>Autonomous Operations</SectionTitle>
        <Card>
          <p className="text-white/75 leading-relaxed">
            CoreIdentity applies its governance principles to autonomous operations: authority,
            policy, identity, execution boundaries, evidence, and accountability remain connected
            throughout the execution lifecycle. This operating discipline informs how we design
            Trust Infrastructure for institutional environments.
          </p>
        </Card>
      </section>
</div>
  );
}
