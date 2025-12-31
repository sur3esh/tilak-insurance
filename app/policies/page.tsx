import PageShell from "@/components/PageShell";
import Link from "next/link";

const POLICY_LINKS = [
  { label: "Term Insurance", slug: "term-insurance" },
  { label: "Whole Life Plans", slug: "whole-life-plans" },
  { label: "Endowment Plans", slug: "endowment-plans" },
  { label: "Pension Plans", slug: "pension-plans" },
  { label: "Health Plans", slug: "health-plans" },
  { label: "Child Plans", slug: "child-plans" },
];

export default function PoliciesPage() {
  return (
    <PageShell
      title="Policies"
      subtitle="Explore our portfolio—crafted for protection, savings, retirement, and wealth creation."
      ctaLabel="Buy Policy Online"
      ctaHref="/buy-policy"
    >
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">Choose by Life Stage</h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            Select a category below to view the plan style, who it is best for, and a clean next-step to purchase or
            consult.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {POLICY_LINKS.map((p) => (
              <Link
                key={p.slug}
                href={`/insurance/${p.slug}`}
                className="group rounded-2xl bg-white border border-slate-100 p-6 shadow-sm hover:shadow-lg transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0A1128] group-hover:text-blue-600 transition-colors">{p.label}</span>
                  <span className="text-amber-500 font-bold group-hover:translate-x-1 transition-transform">→</span>
                </div>
                <p className="mt-2 text-sm text-slate-500">View details & recommendations</p>
              </Link>
            ))}
          </div>
        </div>

        <aside className="rounded-[2rem] bg-white border border-slate-100 p-10 shadow-sm">
          <h3 className="text-xl font-serif font-bold text-[#0A1128]">Need Help Choosing?</h3>
          <p className="mt-4 text-slate-600 text-sm leading-relaxed">
            Use our AI concierge or speak to our team to shortlist the best plan based on your goals.
          </p>
          <div className="mt-8 grid gap-3">
            <Link
              href="/"
              className="rounded-full px-6 py-3 text-center font-bold text-white bg-blue-600 hover:bg-blue-700 transition"
            >
              Talk to AI Concierge
            </Link>
            <Link
              href="/services"
              className="rounded-full px-6 py-3 text-center font-bold text-[#0A1128] bg-amber-300 hover:bg-amber-400 transition"
            >
              Customer Services
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
