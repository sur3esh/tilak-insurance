'use client';
import React from 'react';
 import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, PRIMARY_NAV } from '../constants';

const Footer: React.FC = () => {
  const toSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  return (
    <footer className="bg-[#0A1128] text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="h-10 w-10 gold-gradient rounded-full flex items-center justify-center">
                <span className="text-[#0A1128] font-bold text-xl">T</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white">TILAK<span className="text-blue-500 font-serif italic">LIFE</span></h1>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              At Tilak Life Elite, we believe insurance is not just a policy, but a promise. A promise of a secure future, a lasting legacy, and absolute peace of mind for you and your loved ones.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Our Solutions</h4>
            <ul className="space-y-4 text-slate-400">
              {[
                "Term Insurance",
                "Whole Life Plans",
                "Endowment Plans",
                "Pension Plans",
                "Health Plans",
                "Child Plans",
              ].map((label) => (
                <li key={label}>
                  <Link
                    href={`/insurance/${toSlug(label)}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              {PRIMARY_NAV.slice(1, 6).map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-blue-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Concierge Desk</h4>
            <ul className="space-y-6 text-slate-400">
              <li className="flex gap-4">
                <Phone className="text-amber-400 shrink-0" size={20} />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-amber-400 shrink-0" size={20} />
                <span className="break-all">{CONTACT_INFO.email}</span>
              </li>
              <li className="flex gap-4">
                <MapPin className="text-amber-400 shrink-0" size={20} />
                <span>{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2024 Tilak Life Insurance Corporation of India. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Fraud Awareness</a>
            <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
              Grievance Cell <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
