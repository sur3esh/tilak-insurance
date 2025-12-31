import PageShell from "@/components/PageShell";
import Link from "next/link";

export default function MoneyBackPage() {
  return (
    <PageShell
      title="Money Back Plans"
      subtitle="Regular payouts + life cover—ideal for structured savings with a classic, low-stress approach."
      ctaLabel="Buy a Plan"
      ctaHref="/buy-policy"
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">Why Money Back?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Liquidity</p>
              <p className="mt-3 font-bold text-[#0A1128]">Periodic payouts</p>
              <p className="mt-2 text-sm text-slate-500">Useful for milestones like education, home, or business needs.</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Protection</p>
              <p className="mt-3 font-bold text-[#0A1128]">Life cover included</p>
              <p className="mt-2 text-sm text-slate-500">Balances savings discipline with family security.</p>
            </div>
          </div>
          <div className="mt-10">
            <Link href="/policies" className="font-bold text-blue-600 hover:text-blue-700 transition">
              Explore all policies →
            </Link>
          </div>
        </div>

        <aside className="rounded-[2rem] bg-white border border-slate-100 p-10 shadow-sm">
          <h3 className="text-xl font-serif font-bold text-[#0A1128]">Next Step</h3>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Share your goal and preferred payout frequency. We will recommend a clean shortlist.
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
              Contact Support
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
