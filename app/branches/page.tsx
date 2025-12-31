import PageShell from "@/components/PageShell";

const BRANCHES = [
  {
    name: "Bemetara (Main)",
    address: "Bemetara, Chhattisgarh",
    hours: "Mon-Sat: 9:00 AM - 6:00 PM",
  },
  {
    name: "Raipur",
    address: "Raipur, Chhattisgarh",
    hours: "Mon-Sat: 9:30 AM - 6:30 PM",
  },
  {
    name: "Bilaspur",
    address: "Bilaspur, Chhattisgarh",
    hours: "Mon-Sat: 9:30 AM - 6:30 PM",
  },
];

export default function BranchesPage() {
  return (
    <PageShell
      title="Branch Locator"
      subtitle="Find your nearest branch—classic in-person support with modern service standards."
      ctaLabel="Customer Services"
      ctaHref="/services"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {BRANCHES.map((b) => (
          <div key={b.name} className="rounded-[2rem] bg-white border border-slate-100 p-8 shadow-sm hover:shadow-lg transition">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600">Branch</p>
            <h3 className="mt-3 text-xl font-serif font-bold text-[#0A1128]">{b.name}</h3>
            <p className="mt-3 text-sm text-slate-600">{b.address}</p>
            <p className="mt-2 text-sm text-slate-500">{b.hours}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
