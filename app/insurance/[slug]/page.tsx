import Link from "next/link";
import PageShell from "@/components/PageShell";

type PageProps = {
  params: { slug: string };
};

const SLUG_TITLES: Record<string, string> = {
  "term-insurance": "Term Insurance",
  "whole-life-plans": "Whole Life Plans",
  "endowment-plans": "Endowment Plans",
  "pension-plans": "Pension Plans",
  "health-plans": "Health Plans",
  "child-plans": "Child Plans",
  siip: "SIIP",
};

const titleFromSlug = (slug: string) =>
  slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

export default function InsuranceDetailPage({ params }: PageProps) {
  const title = SLUG_TITLES[params.slug] ?? titleFromSlug(params.slug);

  return (
    <PageShell
      title={title}
      subtitle="A classic overview—who it fits best, why people choose it, and a clean next step to proceed."
      ctaLabel="Buy Policy Online"
      ctaHref="/buy-policy"
    >
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">Overview</h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            This page is generated dynamically from the URL slug. Replace this text with your real plan details,
            brochures, eligibility rules, and premium examples.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Best For</p>
              <p className="mt-3 font-bold text-[#0A1128]">Families & long-term goals</p>
              <p className="mt-2 text-sm text-slate-500">Ideal for people who want a structured plan and clarity.</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Highlights</p>
              <p className="mt-3 font-bold text-[#0A1128]">Simple benefits</p>
              <p className="mt-2 text-sm text-slate-500">Focus on key cover and payout structure.</p>
            </div>
          </div>

          <div className="mt-10">
            <Link href="/policies" className="font-bold text-blue-600 hover:text-blue-700 transition">
              Back to Policies →
            </Link>
          </div>
        </div>

        <aside className="rounded-[2rem] bg-white border border-slate-100 p-10 shadow-sm">
          <h3 className="text-xl font-serif font-bold text-[#0A1128]">Next Steps</h3>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Share your age, goal, budget, and timeline. We will suggest a clean shortlist.
          </p>
          <div className="mt-8 grid gap-3">
            <Link
              href="/buy-policy"
              className="rounded-full px-6 py-3 text-center font-bold text-[#0A1128] bg-amber-300 hover:bg-amber-400 transition"
            >
              Buy Policy Online
            </Link>
            <Link
              href="/services"
              className="rounded-full px-6 py-3 text-center font-bold text-white bg-[#0A1128] hover:bg-[#0A1128]/90 transition"
            >
              Customer Services
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
