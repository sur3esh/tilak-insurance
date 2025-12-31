'use client';
import React from 'react';
import { 
  ShieldCheck, 
  HeartPulse, 
  Coins, 
  PiggyBank, 
  UserRound, 
  MapPin, 
  Globe, 
  BriefcaseMedical,
  Users,
  Building2
} from 'lucide-react';
import { NavLink, Policy } from './types';

export const PRIMARY_NAV: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { 
    label: 'Policies', 
    href: '/policies',
    subLinks: ['Term Insurance', 'Whole Life Plans', 'Endowment Plans', 'Pension Plans', 'Health Plans', 'Child Plans']
  },
  { label: 'Money Back Plans', href: '/money-back' },
  { label: 'ULIP', href: '/ulip' },
  { label: 'Customer Services', href: '/services' },
  { label: 'Branch Locator', href: '/branches' }
];

export const POLICIES_DATA: Policy[] = [
  {
    id: 'term',
    title: 'Term Insurance',
    category: 'Protection',
    description: 'Pure protection for your family at affordable premiums.',
    icon: 'ShieldCheck',
    color: 'bg-blue-600'
  },
  {
    id: 'whole-life',
    title: 'Whole Life Plans',
    category: 'Legacy',
    description: 'Coverage for your entire lifetime with death benefits.',
    icon: 'HeartPulse',
    color: 'bg-indigo-600'
  },
  {
    id: 'siip',
    title: 'SIIP',
    category: 'Investment',
    description: 'Systematic Investment Insurance Plan for dual benefits.',
    icon: 'Coins',
    color: 'bg-emerald-600'
  },
  {
    id: 'endowment',
    title: 'Endowment Plans',
    category: 'Savings',
    description: 'Guaranteed returns combined with life cover.',
    icon: 'PiggyBank',
    color: 'bg-amber-600'
  }
];

export const CONTACT_INFO = {
  phone: '+91 6268 025 095',
  email: 'support@tilaklifeinsurance.com',
  address: 'Bemetara, Chhattisgarh',
  workingHours: 'Mon - Sat: 9:00 AM - 6:00 PM'
};
