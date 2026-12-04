import { Helmet } from "react-helmet-async";
import { LayerHero, ArchitectureNav, SectionHead, InfoCard, InstitutionalCTA } from "../components/institutional";

export function VerificationAtScalePage() {
  return (
    <div className="space-y-12 cidg-framework-page">
      <Helmet>
        <title>Verification at Scale | CoreIdentity</title>
        <meta
          name="description"
          content="Verification at Scale tests specified policy behavior and checks authorization on supported execution paths."
        />
      </Helmet>

      <LayerHero
        eyebrow="Institutional Architecture"
        title="Verification at Scale"
        lead={
          <>
            A governance policy that reads correctly on paper can still contain contradictions
            that only surface in production — at the worst possible moment, across thousands of
            agents at once. Verification at Scale addresses that gap:{" "}
            <span className="text-ink">test defined policy behavior before activation and evaluate the current grant when a supported action is requested.</span>
          </>
        }
      />

      <ArchitectureNav current="verification-at-scale" />

      <section>
        <SectionHead
          eyebrow="Why it matters"
          title="Policy review and runtime checks do different work"
          intro="A policy test can show that specified cases behave as expected. It does not prove that every future input or integration is covered. Check the authorization decision again when requests arrive."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard title="Tested before activation">
            Test allowed, out-of-scope, revoked and conflicting requests on the agreed workflow. Document the tested cases and the boundaries that remain unverified.
          </InfoCard>
          <InfoCard title="Checked at the point of action">
            Evaluate the current authority on supported paths. If required authority is absent, expired, or withdrawn, the request is denied; requirements for escalation are defined separately.
          </InfoCard>
        </div>
      </section>

      <InstitutionalCTA />
    </div>
  );
}

export default VerificationAtScalePage;
