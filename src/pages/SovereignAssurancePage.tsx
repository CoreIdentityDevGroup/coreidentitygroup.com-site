import { Helmet } from "react-helmet-async";
import { LayerHero, ArchitectureNav, SectionHead, InfoCard, ProofStat, InstitutionalCTA } from "../components/institutional";

export function SovereignAssurancePage() {
  return (
    <div className="space-y-12 cidg-framework-page">
      <Helmet>
        <title>Sovereign Assurance | CoreIdentity</title>
        <meta
          name="description"
          content="Sovereign Assurance describes how authority and accountability are traced across governed multi-agent workflows."
        />
      </Helmet>

      <LayerHero
        eyebrow="Institutional Architecture"
        title="Sovereign Assurance"
        lead={
          <>
            In a fleet, authority passes from agent to agent, and trust can silently compound down
            the chain. One compromised link can propagate elevated permissions across a workflow
            no person ever inspected.{" "}
            <span className="text-ink">Sovereign Assurance defines how to trace and constrain delegations across the connected workflow.</span>
          </>
        }
      />

      <ArchitectureNav current="sovereign-assurance" />

      <section>
        <SectionHead
          eyebrow="Why it matters"
          title="A fleet is only as governed as its weakest delegation"
          intro="Coordinated autonomy multiplies capability — and multiplies the surface for something to go wrong. Without a traceable lineage, an institution cannot answer which agent granted authority to which, or whether a long-running agent still deserves the trust it was issued."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Traceable lineage">
            Track who granted authority, the scope and expiry of each delegation, and the evidence required for review. Authority at issuance is not authority held forever.
          </InfoCard>
          <InfoCard title="Continuous supervision">
            Use the monitoring signals available for the supported workflow to review deviations and decide how to escalate. Monitoring does not imply the ability to block an action.
          </InfoCard>
          <InfoCard title="Contained, not guessed">
            On supported enforcement paths, a missing or invalid grant stops the governed request from proceeding. Specify how connected systems handle revocation and in-flight work.
          </InfoCard>
        </div>
      </section>

      <section>
        <SectionHead title="What to validate" intro="Test authority, oversight, and containment in the specific deployment." />
        <div className="grid gap-4 sm:grid-cols-3">
          <ProofStat value="Lineage" label="Who granted authority?" detail="Verify the trace from institution to each scoped delegation" />
          <ProofStat value="Review" label="How do boundaries change?" detail="Define monitoring coverage and reapproval triggers" />
          <ProofStat value="Containment" label="What happens when authority ends?" detail="Test that revocation stops the next action on the governed path" />
        </div>
      </section>

      <InstitutionalCTA />
    </div>
  );
}

export default SovereignAssurancePage;
