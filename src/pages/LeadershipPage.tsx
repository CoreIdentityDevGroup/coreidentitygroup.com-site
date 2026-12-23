import React, { useEffect, useState } from "react";
import { PortableText } from "@portabletext/react";
import type { PortableTextComponents } from "@portabletext/react";
import { Card, PageTitle, SectionTitle, Eyebrow } from "../components/ui";
import { getTeamMembers, isSanityConfigured, type SanityTeamMember } from "../lib/queries";
import { Helmet } from "react-helmet-async";

const ToddMorganLeadershipProfile = "/images/brand/todd-morgan-optimized.webp?v=20261116b";
// Portable text renderer for biography blocks
const bioComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-white/70 leading-relaxed">{children}</p>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="text-white">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }) => (
      <a href={value?.href} className="text-teal-400 hover:text-teal-300" target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
};

// Hardcoded fallback — shown while Sanity is not yet configured
const FALLBACK_MEMBERS: SanityTeamMember[] = [
  {
    _id: 'todd-morgan',
    name: 'Todd Morgan',
    title: 'Founder & Chief Executive Officer',
    bio: undefined,
    photo: null,
    linkedIn: 'https://www.linkedin.com/in/toddmorgan-mba/',
  },
];

// Hardcoded bio paragraphs shown for the fallback member
const TODD_CANONICAL_BIO = [
  "Todd Morgan is the founder and CEO of CoreIdentity and the architect of its ecosystem for Governed AI Operations. He founded the company on a principle: organizations can delegate work to AI agents while retaining the authority to set limits and the control to enforce them.",
  "At CoreIdentity, Todd works with leaders to identify where an AI workforce can add value, assess the risks, and decide what to delegate and which decisions should stay with people. He designed the CoreIdentity ecosystem to carry those decisions into practice, from building or connecting agents to testing them before they take on live work. As agents work, the Trust Infrastructure for Autonomous Execution checks each governed action against the authority the organization granted and helps leaders verify the outcome. Leaders use those results to decide what to expand, what to adjust, and where to bring the work back under human control.",
  "Todd brings that same approach to his research as Senior Advisor and Lead Technical Expert for Executive AI Governance on the Global Advisory Board of the International Artificial Intelligence Committee (STANAIC). He contributes to a reference architecture that addresses how organizations can give autonomous agents room to work, step in when needed, and stay accountable for the outcome.",
  "Todd's background spans national security, defense, technology, and private enterprise. He has held full P&L accountability for multi-entity technology-services businesses and built his career on turning strategy into results, strengthening organizations, and developing people. He holds an MBA from the University of Maryland Global Campus and a Bachelor of Science in Information Systems from Post University, and has completed professional certificate programs in responsible AI and AI business strategy.",
];

function MemberCard({ member }: { member: SanityTeamMember }) {
  const isTodd = member.name.trim().toLowerCase() === 'todd morgan';

  return (
    <Card>
      <div className="space-y-5">
        <div className="flex items-start gap-4">
          {member.photo && (
            <img
              src={member.photo}
              alt={member.name}
              className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
            />
          )}
          <div>
            {member._id === "todd-morgan" ? (
              <div className="cidg-leadership-profile-photo-wrap">
                <img src={ToddMorganLeadershipProfile} width="640" height="896" alt="Todd Morgan, Founder and Chief Executive Officer of CoreIdentity" className="cidg-leadership-profile-photo" loading="eager" decoding="async" />
              </div>
            ) : null}
            <div className="text-2xl font-semibold text-white">{member.name}</div>
            <div className="text-sm text-white/50 tracking-widest mt-1 uppercase">
              {member.title}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {isTodd ? (
            TODD_CANONICAL_BIO.map((para, i) => (
              <p key={i} className="text-white/70 leading-relaxed">{para}</p>
            ))
          ) : member.bio && member.bio.length > 0 ? (
            <PortableText value={member.bio} components={bioComponents} />
          ) : null}
        </div>



        {isTodd && (
          <p className="text-white/70 leading-relaxed italic" data-leadership-tagline>
            “The greatest superpower is the ability to change yourself.”
          </p>
        )}

        {member.linkedIn && (
          <a
            href={member.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="mt-3 inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary transition cidg-linkedin-link"
          >
            <img src="/images/brand/linkedin-transparent.png" alt="" className="h-5 w-5 object-contain" aria-hidden="true" />
          </a>
        )}
      </div>
    </Card>
  );
}

export function LeadershipPage() {
  const [members, setMembers] = useState<SanityTeamMember[]>(FALLBACK_MEMBERS);
  const [loading, setLoading] = useState(isSanityConfigured);

  useEffect(() => {
    if (!isSanityConfigured) {
      setMembers(FALLBACK_MEMBERS);
      setLoading(false);
      return;
    }
    getTeamMembers()
      .then((data) => setMembers(data.length > 0 ? data : FALLBACK_MEMBERS))
      .catch(() => setMembers(FALLBACK_MEMBERS))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-12 cidg-leadership-page">
      <Helmet>
        <title>Leadership | CoreIdentity</title>
        <meta name="description" content="Todd Morgan leads CoreIdentity as Founder and CEO, developing Governed AI Operations and Trust Infrastructure for Autonomous Execution." />
      </Helmet>
      <div className="space-y-4">
        <Eyebrow>COREIDENTITY</Eyebrow>
        <PageTitle>Leadership</PageTitle>
        <p className="text-white/70 max-w-3xl leading-relaxed">CoreIdentity is led by founder and Chief Executive Officer Todd Morgan, who is establishing the institutional architecture required for organizations to govern autonomous execution while preserving human authority, accountability, and control.</p>
      </div>

      <section className="space-y-5">
        <SectionTitle>Executive Leadership</SectionTitle>

        {loading ? (
          <Card>
            <div className="animate-pulse space-y-4">
              <div className="h-6 bg-white/10 rounded w-48" />
              <div className="h-3 bg-white/10 rounded w-32" />
              <div className="space-y-3 mt-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-4 bg-white/10 rounded w-full" />
                ))}
              </div>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            {members.filter((member) => member.name.trim().toLowerCase() !== 'todd armstrong').map((member) => (
              <React.Fragment key={member._id}>
                <MemberCard member={member} />
                {member.name.trim().toLowerCase() === 'todd morgan' && (
            <Card>
              <div className="space-y-5">
                <div>
                  <div className="text-2xl font-semibold text-white">Todd Armstrong</div>
                  <div className="text-sm text-white/50 tracking-widest mt-1 uppercase">Founding Vice President, Business Development &amp; Client Success</div>
                </div>
                <div className="space-y-4">
                  <p className="text-white/70 leading-relaxed">Todd Armstrong brings more than three decades of experience in consultative sales, business development, operational management and client relationship leadership to CoreIdentity Development Group.</p>
                  <p className="text-white/70 leading-relaxed">As Founding Vice President of Business Development &amp; Client Success, Todd leads CoreIdentity’s commercial growth strategy, focusing on market expansion, strategic relationships, client acquisition and long-term client success. He works alongside executive and technical leadership to align CoreIdentity’s Governed AI Operations capabilities with the operational needs and strategic objectives of prospective clients, helping organizations identify opportunities for responsible AI adoption and measurable business value.</p>
                  <p className="text-white/70 leading-relaxed">Throughout his career, Todd has demonstrated a talent for identifying emerging market opportunities, developing new territories and guiding organizations through growth and change. As General Manager of DJ World, he oversaw multistate operations, developed regional markets and led sales teams. He subsequently spent nearly two decades as Sales Manager at Power Station Events, contributing to its growth into a multimillion-dollar, multidisciplinary event services organization.</p>
                  <p className="text-white/70 leading-relaxed">Todd’s approach to business is grounded in a simple principle: deliver more value than you receive in return. As founder and facilitator of the international Mastermind Collective, he brings a deep commitment to human potential, personal accountability and leadership development.</p>
                  <p className="text-white/70 leading-relaxed">At CoreIdentity, Todd combines commercial expertise with a human-centered leadership philosophy, championing a future in which autonomous technology and responsible human leadership work together to create lasting value.</p>
                </div>
              </div>
            </Card>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
