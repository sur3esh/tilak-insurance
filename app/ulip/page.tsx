import PageShell from "@/components/PageShell";
import Link from "next/link";

export default function UlipPage() {
  return (
    <PageShell
      title="ULIP"
      subtitle="Protection + investment—built for long-term wealth creation with disciplined contributions."
      ctaLabel="Explore ULIP Options"
      ctaHref="/policies"
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">How ULIP Works</h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            A portion of your premium provides life cover, while the rest is invested as per your selected strategy.
            Ideal for long-term goals when you want clean tracking and portfolio discipline.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Growth</p>
              <p className="mt-3 font-bold text-[#0A1128]">Market-linked returns</p>
              <p className="mt-2 text-sm text-slate-500">Suitable if you can stay invested for the long term.</p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Control</p>
              <p className="mt-3 font-bold text-[#0A1128]">Fund switching</p>
              <p className="mt-2 text-sm text-slate-500">Adjust allocation as your risk profile changes over time.</p>
            </div>
          </div>
          <div className="mt-10">
            <Link href="/buy-policy" className="font-bold text-blue-600 hover:text-blue-700 transition">
              Get a quote →
            </Link>
          </div>
        </div>

        <aside className="rounded-[2rem] bg-white border border-slate-100 p-10 shadow-sm">
          <h3 className="text-xl font-serif font-bold text-[#0A1128]">Recommended</h3>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Tell us your goal (10–20 years) and monthly budget. We will suggest a simple shortlist.
          </p>
          <div className="mt-8 grid gap-3">
            <Link
              href="/buy-policy"
              className="rounded-full px-6 py-3 text-center font-bold text-[#0A1128] bg-amber-300 hover:bg-amber-400 transition"
            >
              Buy Policy Online
            </Link>
            <Link
              href="/insurance/siip"
              className="rounded-full px-6 py-3 text-center font-bold text-white bg-blue-600 hover:bg-blue-700 transition"
            >
              Explore SIIP
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
