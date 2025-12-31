'use client'; 

import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroCarousel from '@/components/HeroCarousel';
import PolicyGrid from '@/components/PolicyGrid';
import Footer from '@/components/Footer';
import GeminiAdvisor from '@/components/GeminiAdvisor'; 
import { MessageSquare } from 'lucide-react';

// Next.js mein component ka naam Page ya Home rakhna behtar hai
const Page: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        {/* Spacer for fixed nav - ensures content isn't hidden under Navbar */}
        <div className="h-[72px] lg:h-[116px]"></div>
        
        <HeroCarousel />
        
        {/* Stat Bar */}
        <div className="bg-[#0A1128] py-12 relative overflow-hidden">
          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            {[
              { label: 'Families Secured', value: '1.2M+' },
              { label: 'Claim Ratio', value: '99.4%' },
              { label: 'Agents Pan-India', value: '50K+' },
              { label: 'Trust Assets', value: '₹500Cr+' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-serif font-bold text-amber-400 mb-2">{stat.value}</div>
                <div className="text-slate-400 text-xs md:text-sm uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </div>

        <PolicyGrid />
        
        {/* About Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-400 opacity-20 blur-3xl rounded-full"></div>
               <img 
                 src="/images/aboutus.jpg" 
                 alt="Luxury Security" 
                 className="rounded-[3rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
               />
               <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl z-20 border border-slate-100 hidden md:block">
                  <p className="text-[#0A1128] font-bold text-xl font-serif mb-1">Tilak Ram Sahu</p>
                  <p className="text-slate-500 text-sm italic">Founder & Visionary</p>
               </div>
            </div>
            
            <div className="lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-[0.2em] uppercase text-xs">A Legacy of Trust</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-3 mb-8 text-[#0A1128]">Crafting Security Since Decades</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Tilak Life was born from a singular vision: to make world-class insurance accessible while maintaining the personal touch of a classic advisory. We blend traditional values with modern technology to protect what truly matters.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-[#0A1128] mb-2">Heritage</h4>
                  <p className="text-sm text-slate-500">Decades of service across Chhattisgarh and India.</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-[#0A1128] mb-2">Modernity</h4>
                  <p className="text-sm text-slate-500">AI-driven plans for the tech-savvy generation.</p>
                </div>
              </div>
              
              <button className="group text-blue-600 font-bold flex items-center gap-2 transition-all">
                Learn More About Our Journey 
                <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </div>
        </section>

        {/* AI Chatbot Section */}
        <GeminiAdvisor />

        {/* Floating WhatsApp Action */}
        <div className="fixed bottom-8 right-8 z-[100]">
          <button 
            onClick={() => window.open('https://wa.me/YOUR_NUMBER', '_blank')}
            className="h-16 w-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all"
          >
             <MessageSquare size={32} />
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Page; // Default export is must