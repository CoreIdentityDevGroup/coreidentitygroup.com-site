import { Helmet } from "react-helmet-async";

const markets = [
  { title: "Private Capital Markets", body: "Evaluate diligence and portfolio reporting workflows where investment decisions and external reporting remain with authorized people." },
  { title: "Banking & Financial Services", body: "Assess workflow candidates such as transaction-exception routing, with regulated decisions and movement of funds outside the proposed agent scope." },
  { title: "Construction", body: "Evaluate agent-assisted project, procurement, schedule, and operational workflows, and retain human oversight where decisions carry consequences." },
  { title: "Sovereign Nations", body: "Plan governed agent workflows for public services and digital government, with the relevant authority, data, and oversight requirements defined for each use case." },
  { title: "Healthcare", body: "Assess healthcare workflows where agent access must be limited and the boundaries between administrative work and clinical judgment must be clear." },
  { title: "Critical Infrastructure", body: "Assess bounded support workflows such as maintenance-ticket triage; safety-critical controls stay out of scope unless specifically evaluated." },
  { title: "Energy & Utilities", body: "Consider support workflows such as routing maintenance exceptions while critical operations stay under the operator’s authority." },
  { title: "Manufacturing", body: "Assess quality, maintenance, or procurement workflows without assuming access to production controls or robotics." },
  { title: "Smart Cities & Digital Government", body: "Assess where governed agents could assist digital services and where public authority and oversight must stay with people." },
  { title: "Autonomous Enterprise", body: "Give enterprises a common governance architecture for AI agents and autonomous workflows across business functions while preserving accountability, evidence, and executive control." }
];

export default function MarketsWeServePage(){
 return <><Helmet><title>Markets We Serve | CoreIdentity</title><meta name="description" content="Explore where CoreIdentity applies Governed AI Operations in regulated and mission-critical environments."/></Helmet>
 <div className="cidg-markets-page">
  <section className="cidg-markets-hero"><div className="cidg-markets-shell"><p className="cidg-markets-kicker">Markets We Serve</p><h1>One architecture. Many institutional environments.</h1><p className="cidg-markets-lede">CoreIdentity helps organizations define where agents can act, what people must still approve, and what evidence they need to verify the result. Each example below is an application area, not a claim of a live deployment or certification.</p></div></section>
  <section className="cidg-markets-intro"><div className="cidg-markets-shell cidg-markets-intro-grid"><p className="cidg-markets-kicker">Institutional Application</p><div><h2>The governance requirement is horizontal.</h2><p>Across markets, the requirement is the same: define who can authorize the work, enforce limits on supported actions, and preserve evidence that can show whether the controls worked.</p></div></div></section>
  <section className="cidg-markets-list"><div className="cidg-markets-shell">{markets.map((m,i)=><article className="cidg-market-row" key={m.title}><div className="cidg-market-number">{String(i+1).padStart(2,"0")}</div><div className="cidg-market-copy"><h2>{m.title}</h2><p>{m.body}</p></div></article>)}</div></section>
  <section className="cidg-markets-close"><div className="cidg-markets-shell"><p className="cidg-markets-kicker">The Institutional Standard</p><h2>Delegate Execution.<br/>Never Surrender Control.</h2><p>Trust Infrastructure for Autonomous Execution connects those rules to supported actions and helps institutions verify the work they authorized.</p></div></section>
 </div></>;
}
