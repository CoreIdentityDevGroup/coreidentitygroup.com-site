import { Link } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";
import { PageTitle } from "../components/ui";

export function FoundersPage() {
  return (
    <div className="space-y-5">
      <Helmet><title>Founder & Leadership | CoreIdentity</title><meta name="description" content="Meet the leadership behind CoreIdentity and learn why we build governed AI operations." /><meta name="robots" content="noindex, nofollow" /></Helmet>
      <PageTitle>Founder &amp; Leadership</PageTitle>
      <p className="max-w-3xl leading-relaxed text-ink-secondary">Learn about the leadership behind CoreIdentity and our work to keep institutions in charge as they delegate work to AI agents.</p>
      <Link className="text-accent underline underline-offset-4" to="/leadership">Meet CoreIdentity leadership →</Link>
    </div>
  );
}
