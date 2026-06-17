/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { UserPlus, Sparkles, Database } from 'lucide-react';
import { Language } from '../types';
import { lookupTranslation } from '../translations';

interface HowItWorksProps {
  language: Language;
}

export default function HowItWorks({ language }: HowItWorksProps) {
  const steps = [
    {
      step: 'Step 1',
      stepUr: 'مرحلہ ۱',
      title: 'howStep1Title' as const,
      desc: 'howStep1Desc' as const,
      icon: UserPlus,
      color: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400',
    },
    {
      step: 'Step 2',
      stepUr: 'مرحلہ ۲',
      title: 'howStep2Title' as const,
      desc: 'howStep2Desc' as const,
      icon: Sparkles,
      color: 'bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400',
    },
    {
      step: 'Step 3',
      stepUr: 'مرحلہ ۳',
      title: 'howStep3Title' as const,
      desc: 'howStep3Desc' as const,
      icon: Database,
      color: 'bg-emerald-50 dark:bg-emerald-950/20 text-primary dark:text-accent',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-24 relative overflow-hidden bg-white dark:bg-gray-950">
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-primary/2 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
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
            {lookupTranslation('howItWorksTitle', language)}
          </motion.h2>

          <p className={`text-gray-600 dark:text-gray-400 text-base md:text-lg ${
            language === 'ur' ? 'urdu-text text-[17px] leading-relaxed' : ''
          }`}>
            {lookupTranslation('howItWorksSub', language)}
          </p>
        </div>

        {/* Horizontal Card Connection Line (Desktop) */}
        <div className="relative mt-8">
          <div className="hidden lg:block absolute top-[68px] left-[15%] right-[15%] h-[2px] bg-gray-150 dark:bg-gray-800 -z-0"></div>

          {/* Three steps mapping */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((item, i) => {
              const StepIcon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center p-6 bg-white/60 dark:bg-gray-950/20 backdrop-blur-md rounded-2xl border border-transparent hover:border-gray-150 dark:hover:border-gray-800/80 transition-colors"
                >
                  {/* Step ID Badge Bubble */}
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center border shadow-sm ${item.color} mb-6 relative hover:scale-105 transition-transform duration-300`}>
                    <StepIcon className="h-6 w-6" />
                    {/* Step badge in card corner */}
                    <span className="absolute -top-2.5 -right-2.5 h-6 px-2 text-[10px] font-bold rounded-lg bg-primary text-white border-2 border-white dark:border-gray-950 flex items-center justify-center">
                      {language === 'en' ? item.step : item.stepUr}
                    </span>
                  </div>

                  {/* Step Text Fields */}
                  <div className="space-y-2 mt-2">
                    <h3 className={`font-display font-extrabold text-lg text-gray-900 dark:text-gray-100 ${
                      language === 'ur' ? 'urdu-text text-xl leading-normal' : ''
                    }`}>
                      {lookupTranslation(item.title, language)}
                    </h3>
                    <p className={`text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm ${
                      language === 'ur' ? 'urdu-text text-[15px] leading-relaxed' : ''
                    }`}>
                      {lookupTranslation(item.desc, language)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
