'use client';

import React from 'react';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { POLICIES_DATA } from '../constants';

const PolicyGrid: React.FC = () => {
  const toSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-") // Spaces ko hyphen bana dega (e.g. "Term Insurance" -> "term-insurance")
      .replace(/(^-|-$)/g, "");

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold tracking-[0.2em] uppercase text-[10px] md:text-xs">
            Our Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-3 mb-6 text-[#0A1128]">
            Designed for Every Life Stage
          </h2>
          <p className="text-slate-600 text-lg">
            From childhood dreams to retirement serenity, our diverse range of plans ensures that every milestone is protected with class and security.
          </p>
        </div>

        {/* Policies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {POLICIES_DATA.map((policy) => {
            const IconName = policy.icon as keyof typeof LucideIcons;
            const IconComponent = (LucideIcons[IconName] as React.ElementType) || LucideIcons.Shield;
            
            return (
              <div 
                key={policy.id}
                className="group relative bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className={`h-14 w-14 ${policy.color || 'bg-blue-600'} text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  <IconComponent size={28} />
                </div>

                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
                  {policy.category}
                </span>
                
                <h3 className="text-2xl font-bold mt-2 mb-4 group-hover:text-blue-600 transition-colors">
                  {policy.title}
                </h3>
                
                <p className="text-slate-500 leading-relaxed mb-8 text-sm">
                  {policy.description}
                </p>
                
                {/* ✅ FIXED LINK HERE: 'insurance' ko 'policy' kar diya */}
                <Link 
                  href={`/policy/${toSlug(policy.title)}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0A1128] hover:text-blue-600 transition-all group/link"
                >
                  View Details
                  <LucideIcons.ArrowRight size={16} className="text-amber-500 group-hover/link:translate-x-1 transition-transform" />
                </Link>

                <div className="absolute -right-6 -bottom-6 opacity-[0.03] group-hover:opacity-[0.08] group-hover:-rotate-12 transition-all duration-700 pointer-events-none">
                    <IconComponent size={140} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-20 relative overflow-hidden bg-[#0A1128] rounded-[2.5rem] shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-transparent"></div>
          
          <div className="relative z-10 p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4 italic text-amber-100 leading-tight">
                "Legacy is not what we leave behind,<br className="hidden md:block"/> 
                but the security we build today."
              </h3>
              <p className="text-slate-400 text-lg">
                Join over <span className="text-amber-400 font-bold">1M+ families</span> who trust Tilak Life.
              </p>
            </div>
            
            <button className="bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#0A1128] px-10 py-5 rounded-full font-bold whitespace-nowrap hover:scale-105 active:scale-95 transition-all shadow-xl hover:shadow-amber-500/20">
              Calculate Your Premium
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyGrid;