import PageShell from "@/components/PageShell";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <PageShell
      title="Customer Services"
      subtitle="Classic support—quick assistance for queries, updates, and guidance."
      ctaLabel="Branch Locator"
      ctaHref="/branches"
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">How We Help</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="font-bold text-[#0A1128]">Policy Guidance</p>
              <p className="mt-2 text-sm text-slate-500">Shortlist plans, compare benefits, and understand eligibility.</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="font-bold text-[#0A1128]">Premium & Renewal</p>
              <p className="mt-2 text-sm text-slate-500">Payment assistance and renewal reminders for continuity.</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="font-bold text-[#0A1128]">Claims Support</p>
              <p className="mt-2 text-sm text-slate-500">Clear steps and documentation guidance for smooth processing.</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="font-bold text-[#0A1128]">Updates & Changes</p>
              <p className="mt-2 text-sm text-slate-500">Nominee update, contact update, and basic servicing requests.</p>
            </div>
          </div>
        </div>

        <aside className="rounded-[2rem] bg-white border border-slate-100 p-10 shadow-sm">
          <h3 className="text-xl font-serif font-bold text-[#0A1128]">Quick Actions</h3>
          <div className="mt-6 grid gap-3">
            <Link
              href="/buy-policy"
              className="rounded-full px-6 py-3 text-center font-bold text-[#0A1128] bg-amber-300 hover:bg-amber-400 transition"
            >
              Buy Policy Online
            </Link>
            <Link
              href="/policies"
              className="rounded-full px-6 py-3 text-center font-bold text-white bg-blue-600 hover:bg-blue-700 transition"
            >
              View Policies
            </Link>
            <Link
              href="/branches"
              className="rounded-full px-6 py-3 text-center font-bold text-white bg-[#0A1128] hover:bg-[#0A1128]/90 transition"
            >
              Find a Branch
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
