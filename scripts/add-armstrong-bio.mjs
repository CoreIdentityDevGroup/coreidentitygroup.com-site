import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const path = 'src/pages/LeadershipPage.tsx';
const anchor = '            {members.map((member) => (\n              <MemberCard key={member._id} member={member} />\n            ))}';
const card = `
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
            </Card>`;
let source = readFileSync(path, 'utf8');
const oldPlacement = anchor + card;
const orderedPlacement = `            {members.filter((member) => member.name.trim().toLowerCase() !== 'todd armstrong').map((member) => (\n              <React.Fragment key={member._id}>\n                <MemberCard member={member} />\n                {member.name.trim().toLowerCase() === 'todd morgan' && (` + card + `\n                )}\n              </React.Fragment>\n            ))}`;
if (source.includes(oldPlacement)) {
  source = source.replace(oldPlacement, orderedPlacement);
  writeFileSync(path, source);
} else if (!source.includes('Todd Armstrong')) {
  if (source.split(anchor).length !== 2) throw new Error('Leadership anchor changed');
  source = source.replace(anchor, orderedPlacement);
  writeFileSync(path, source);
}
if (source.split('Todd Armstrong brings').length !== 2) throw new Error('Unexpected Armstrong bio');
execFileSync('npm', ['run', 'build'], { stdio: 'inherit' });
