import PageShell from "@/components/PageShell";

export default function AboutPage() {
  return (
    <PageShell
      title="About Tilak Life"
      subtitle="A legacy-first advisory experience, blending trust, clarity, and modern convenience."
      ctaLabel="Explore Our Policies"
      ctaHref="/policies"
    >
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">Our Promise</h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              Insurance should feel like a premium concierge service, not paperwork. We help you understand your
              options, align them with your goals, and protect your family with confidence.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Trust</p>
                <p className="mt-3 font-bold text-[#0A1128]">Transparent guidance</p>
                <p className="mt-2 text-sm text-slate-500">Simple explanations, clear comparisons, no confusion.</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Legacy</p>
                <p className="mt-3 font-bold text-[#0A1128]">Long-term security</p>
                <p className="mt-2 text-sm text-slate-500">Plans designed around life stages and milestones.</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Service</p>
                <p className="mt-3 font-bold text-[#0A1128]">Concierge support</p>
                <p className="mt-2 text-sm text-slate-500">Fast answers, branch access, and dedicated assistance.</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Modern</p>
                <p className="mt-3 font-bold text-[#0A1128]">Digital-first experience</p>
                <p className="mt-2 text-sm text-slate-500">Quick discovery, clean design, and easy navigation.</p>
              </div>
            </div>
          </div>
        </div>

        <aside className="rounded-[2rem] bg-white border border-slate-100 p-10 shadow-sm">
          <h3 className="text-xl font-serif font-bold text-[#0A1128]">Quick Facts</h3>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Advisory</span>
              <span className="text-sm font-bold text-[#0A1128]">Elite</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Focus</span>
              <span className="text-sm font-bold text-[#0A1128]">Protection + Wealth</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Support</span>
              <span className="text-sm font-bold text-[#0A1128]">Mon-Sat</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Coverage</span>
              <span className="text-sm font-bold text-[#0A1128]">All Life Stages</span>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
