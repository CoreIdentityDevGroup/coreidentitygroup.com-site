import { Link } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";
import { Card, PageTitle, SectionTitle, Eyebrow } from "../components/ui";

// GOVERNED_TRANSFORMATION_RELEASE_20260909
export function SmartNationAIPage() {
  return (
    <div className="space-y-12">
      <Helmet><title>SmartNation AI — Workforce Intelligence | CoreIdentity</title><meta name="description" content="Explore SmartNation AI workforce capabilities and versioned Workforce Packs for CoreIdentity’s Governed AI Operations." /></Helmet>
      <div className="space-y-3">
        <Eyebrow>WORKFORCE INTELLIGENCE</Eyebrow>
        <PageTitle>SmartNation AI</PageTitle>
        <p className="text-white/70 max-w-3xl leading-relaxed">SmartNation AI is the workforce intelligence layer of the CoreIdentity ecosystem. Its catalog helps teams identify capability candidates and compose Workforce Packs that connect selected digital workers with accountable human owners.</p>
      </div>
      <section className="space-y-5">
        <SectionTitle>From business requirement to workforce composition</SectionTitle>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {title:"Capability matching",text:"Compare workflow requirements with catalog capabilities. Candidate matches support assessment; suitability is confirmed with evidence."},
            {title:"Versioned Workforce Packs",text:"Record selected agent versions, assignment evidence, and human responsibilities in a preserved workforce composition."},
            {title:"Governance context",text:"Carry workforce composition into opportunity approval with accountable ownership, defined scope, boundaries, and expiry."},
          ].map(item => <Card key={item.title}><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-white/70 mt-3 leading-relaxed">{item.text}</p></Card>)}
        </div>
      </section>
      <section className="space-y-5">
        <SectionTitle>Part of Governed AI Operations</SectionTitle>
        <p className="text-white/70 max-w-3xl leading-relaxed">CoreIdentity advisory helps teams choose a workflow and define what people still need to approve. SmartNation AI helps compose the workforce. Trust Infrastructure for Autonomous Execution connects approved authority to supported actions when the workflow is deployed.</p>
        <p className="text-white/70 max-w-3xl leading-relaxed">Catalog entries are capability records, not proof of a live deployment, certification, or measured performance. Deployment and operating results require their own evidence.</p>
        <div className="flex flex-wrap gap-5"><Link to="/advisory" className="cidg-readable-link underline">Explore advisory</Link><a href="https://portal.coreidentitygroup.com/#/smartnation" className="cidg-readable-link underline">Open the SmartNation catalog</a></div>
      </section>
    </div>
  );
}
