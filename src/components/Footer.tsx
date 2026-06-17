/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Pill, Facebook, Instagram, Heart, ArrowUp } from 'lucide-react';
import { Language } from '../types';
import { lookupTranslation } from '../translations';

interface FooterProps {
  language: Language;
  scrollToSection: (id: string) => void;
}

export default function Footer({ language, scrollToSection }: FooterProps) {
  const socialIcons = [
    { icon: Facebook, href: 'https://facebook.com/barakatmedical' },
    { icon: Instagram, href: 'https://instagram.com/barakatmedical' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-950 py-12 md:py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Primary Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-slate-800 pb-12 mb-10">
          
          {/* Brand Info panel */}
          <div className="space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2 group cursor-pointer text-left"
            >
              <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center text-white shrink-0">
                <Pill className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="block font-display font-black text-base text-white tracking-widest leading-none">
                  {language === 'en' ? 'BARAKAT' : 'برکت'}
                </span>
                <span className="block text-[10px] font-bold text-accent tracking-widest uppercase mt-0.5">
                  {language === 'en' ? 'MEDICAL STORE' : 'میڈیکل سٹور'}
                </span>
              </div>
            </button>
            
            <p className={`text-xs text-slate-400 leading-relaxed ${
              language === 'ur' ? 'urdu-text text-sm' : ''
            }`}>
              {lookupTranslation('footDesc', language)}
            </p>

            <div className="flex gap-3 pt-2">
              {socialIcons.map((sm, idx) => {
                const SmIcon = sm.icon;
                return (
                  <a
                    key={idx}
                    href={sm.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-705 text-slate-300 hover:text-white transition-colors"
                  >
                    <SmIcon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links panel */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              {lookupTranslation('footQuickLinks', language)}
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              {[
                { id: 'home', key: 'navHome' as const },
                { id: 'features', key: 'navFeatures' as const },
                { id: 'how-it-works', key: 'navHowItWorks' as const },
                { id: 'pos-testbed', key: 'adminConsole' as const },
                { id: 'pricing', key: 'navPricing' as const },
                { id: 'contact', key: 'navContact' as const },
              ].map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className={`hover:text-white transition-colors cursor-pointer text-slate-400 ${
                      language === 'ur' ? 'urdu-text' : ''
                    }`}
                  >
                    {lookupTranslation(link.key, language)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Location details summary */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Regional Facility
            </h4>
            <p className="text-xs leading-relaxed text-slate-400 font-sans">
              Mizan Chowk <br />
              Quetta, Balochistan, Pakistan <br />
              Phone: +92 81 2824200 <br />
              Email: info@barakatmedical.pk
            </p>
          </div>

          {/* Compliance Info panel */}
          <div className="space-y-3 col-span-1">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-1.5">
              Regulatory Approval
            </h4>
            <div className="p-3.5 bg-slate-800/50 border border-slate-800 rounded-2xl text-[10px] text-slate-400 leading-normal">
              <span className="font-bold text-accent block mb-1">BHRA CERTIFIED</span>
              Licensed for wholesale pharmaceutical sales and storage under license index PK-QTA-2026.
              Registered under category 'A' formulary storage compliance.
            </div>
          </div>

        </div>

        {/* Footer Base License and Copyrights */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-[10px] text-slate-500 font-sans">
          <p className={language === 'ur' ? 'urdu-text text-xs' : ''}>
            {lookupTranslation('footRights', language)}
          </p>

          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-1 hover:text-white transition-colors text-slate-500 text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            <span>Back to top / اوپر جائیں</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
