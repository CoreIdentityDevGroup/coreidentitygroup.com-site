import { Helmet } from "react-helmet-async";
import { LayerHero, ArchitectureNav, SectionHead, InfoCard, ProofStat, InstitutionalCTA } from "../components/institutional";

export function ExecutionIntegrityPage() {
  return (
    <div className="space-y-12 cidg-framework-page">
      <Helmet>
        <title>Execution Integrity | CoreIdentity</title>
        <meta
          name="description"
          content="Execution Integrity links supported agent actions to the requesting identity, current authority, and available outcome evidence."
        />
      </Helmet>

      <LayerHero
        eyebrow="Institutional Architecture"
        title="Execution Integrity"
        lead={
          <>
            When an agent requests access to data or a change in a business system, the review starts with who acted, under whose authority, and what can be confirmed.{" "}
            <span className="text-ink">Execution Integrity connects those records on supported paths.</span>
          </>
        }
      />

      <ArchitectureNav current="execution-integrity" />

      <section>
        <SectionHead
          eyebrow="Why it matters"
          title="A record of who acted and under whose authority"
          intro="An agent’s report alone is not enough. Capture the request and authorization decision separately, and verify the result against the destination system when it can supply reliable evidence."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Identity bound to the request">
            For an integrated agent, associate the request with the agent identity and current delegation. The scope of attribution depends on the connection and records available.
          </InfoCard>
          <InfoCard title="Out-of-scope requests">
            On a governed path, deny or hold a request that does not meet the required controls. What is monitored, blocked, or escalated depends on the integration and agreed policy.
          </InfoCard>
          <InfoCard title="Reviewable evidence">
            Keep the authorization decision, connector response, and destination evidence distinct. A missing or conflicting result is unverified, not proof of success.
          </InfoCard>
        </div>
      </section>

      <section>
        <SectionHead title="What to check in a pilot" intro="Verify each link before relying on the workflow." />
        <div className="grid gap-4 sm:grid-cols-3">
          <ProofStat value="Identity" label="Who requested it?" detail="Confirm the actor and the authority assigned to it" />
          <ProofStat value="Decision" label="Was it allowed?" detail="Review the decision and the applicable grant" />
          <ProofStat value="Outcome" label="What can be verified?" detail="Check independent evidence where the system provides it" />
        </div>
      </section>

      <InstitutionalCTA />
    </div>
  );
}

export default ExecutionIntegrityPage;
