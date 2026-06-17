/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { lookupTranslation } from '../translations';

interface PricingProps {
  language: Language;
  scrollToSection: (id: string) => void;
}

export default function Pricing({ language, scrollToSection }: PricingProps) {
  const tiers = [
    {
      name: 'p1Name' as const,
      price: 'p1Price' as const,
      desc: 'p1Desc' as const,
      popular: false,
      features: [
        'pFeaturePos',
        'pFeatureInv',
        'pFeatureSupport',
      ],
      color: 'border-gray-200 dark:border-gray-850',
    },
    {
      name: 'p2Name' as const,
      price: 'p2Price' as const,
      desc: 'p2Desc' as const,
      popular: true,
      features: [
        'pFeaturePos',
        'pFeatureInv',
        'pFeatureProfiles',
        'pFeatureAnalytics',
        'pFeatureSupport',
      ],
      color: 'border-primary dark:border-accent ring-2 ring-primary/20 dark:ring-accent/15',
    },
    {
      name: 'p3Name' as const,
      price: 'p3Price' as const,
      desc: 'p3Desc' as const,
      popular: false,
      features: [
        'pFeaturePos',
        'pFeatureInv',
        'pFeatureProfiles',
        'pFeatureAnalytics',
        'pFeatureAutoReminders',
        'pFeatureMultiBranch',
        'pFeatureAPI',
        'pFeatureSupport',
      ],
      color: 'border-gray-200 dark:border-gray-850',
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-24 bg-slate-50/50 dark:bg-gray-900/10 border-y border-gray-100 dark:border-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Grid */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`font-display font-extrabold text-3xl sm:text-4xl text-gray-950 dark:text-gray-50 tracking-tight ${
              language === 'ur' ? 'urdu-text text-4xl' : ''
            }`}
          >
            {lookupTranslation('pricingTitle', language)}
          </motion.h2>

          <p className={`text-gray-600 dark:text-gray-400 text-base md:text-lg ${
            language === 'ur' ? 'urdu-text text-[17px] leading-relaxed' : ''
          }`}>
            {lookupTranslation('pricingSub', language)}
          </p>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className={`flex flex-col justify-between p-8 rounded-3xl bg-white dark:bg-gray-950 border relative transition-all duration-300 text-left ${tier.color}`}
            >
              {/* Most Popular Badge */}
              {tier.popular && (
                <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 bg-primary dark:bg-accent text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-1 shadow-md shadow-primary/20">
                  <Sparkles className="h-3 w-3" />
                  <span>{lookupTranslation('pPopular', language)}</span>
                </div>
              )}

              <div className="space-y-6">
                {/* Info block */}
                <div>
                  <h3 className={`font-display font-black text-xl text-gray-950 dark:text-gray-50 ${
                    language === 'ur' ? 'urdu-text text-2xl leading-none' : ''
                  }`}>
                    {lookupTranslation(tier.name, language)}
                  </h3>
                  <p className={`text-xs text-gray-500 dark:text-gray-400 mt-1.5 ${
                    language === 'ur' ? 'urdu-text text-sm' : ''
                  }`}>
                    {lookupTranslation(tier.desc, language)}
                  </p>
                </div>

                {/* Price block */}
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl md:text-4xl font-black text-gray-950 dark:text-gray-50 font-mono tracking-tight">
                    {lookupTranslation(tier.price, language)}
                  </span>
                  <span className={`text-xs font-bold text-gray-400 uppercase tracking-wider block ${
                    language === 'ur' ? 'urdu-text' : ''
                  }`}>
                    {lookupTranslation('p1Period', language)}
                  </span>
                </div>

                {/* Feature line checkmarks */}
                <ul className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-900">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs">
                      <div className="p-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900 shrink-0 mt-0.5 animate-fade">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className={`text-gray-600 dark:text-gray-400 leading-normal ${
                        language === 'ur' ? 'urdu-text text-sm leading-relaxed text-right w-full' : ''
                      }`}>
                        {lookupTranslation(feat as any, language)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Get Started CTA Button */}
              <button
                onClick={() => scrollToSection('pos-testbed')}
                className={`w-full mt-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center transition-all cursor-pointer ${
                  tier.popular
                    ? 'bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/20'
                    : 'bg-slate-50 hover:bg-slate-100 dark:bg-gray-900 dark:hover:bg-gray-850 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-800'
                }`}
              >
                {lookupTranslation('getStarted', language)}
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
