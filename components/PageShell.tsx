import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type PageShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function PageShell({ title, subtitle, children, ctaLabel, ctaHref }: PageShellProps) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <div className="h-[72px] lg:h-[116px]"></div>
        <section className="bg-[#0A1128] text-white py-20 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <p className="text-amber-400 font-bold tracking-[0.25em] uppercase text-[10px] md:text-xs">Tilak Life Elite</p>
              <h1 className="text-4xl md:text-6xl font-serif font-bold mt-4 leading-tight">{title}</h1>
              {subtitle ? <p className="text-slate-300 text-lg md:text-xl mt-6 leading-relaxed">{subtitle}</p> : null}
              {ctaLabel && ctaHref ? (
                <div className="mt-10">
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center justify-center bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#0A1128] px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 active:scale-95 transition-all"
                  >
                    {ctaLabel}
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </section>

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6">{children}</div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
