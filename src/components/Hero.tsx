/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { ArrowRight, Play, ShieldAlert, Sparkles, Activity, PlusCircle, Bookmark } from 'lucide-react';
import { Language } from '../types';
import { lookupTranslation } from '../translations';

interface HeroProps {
  language: Language;
  scrollToSection: (id: string) => void;
  openDemoModal: () => void;
}

export default function Hero({ language, scrollToSection, openDemoModal }: HeroProps) {
  // Simple custom trigger for values counting up on mount
  const [medCount, setMedCount] = useState(0);
  const [patientCount, setPatientCount] = useState(0);
  const [yearsCount, setYearsCount] = useState(0);

  useEffect(() => {
    const d1 = setTimeout(() => {
      let m = 0;
      const interval = setInterval(() => {
        m += 15;
        if (m >= 450) {
          setMedCount(450);
          clearInterval(interval);
        } else {
          setMedCount(m);
        }
      }, 15);
    }, 200);

    const d2 = setTimeout(() => {
      let p = 0;
      const interval = setInterval(() => {
        p += 4;
        if (p >= 120) {
          setPatientCount(120);
          clearInterval(interval);
        } else {
          setPatientCount(p);
        }
      }, 15);
    }, 300);

    const d3 = setTimeout(() => {
      let y = 0;
      const interval = setInterval(() => {
        y += 1;
        if (y >= 15) {
          setYearsCount(15);
          clearInterval(interval);
        } else {
          setYearsCount(y);
        }
      }, 50);
    }, 400);

    return () => {
      clearTimeout(d1);
      clearTimeout(d2);
      clearTimeout(d3);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-gradient-to-b from-emerald-50/40 via-white to-transparent dark:from-gray-950 dark:via-gray-950 dark:to-transparent"
    >
      {/* Background visual graphics - abstract glowing nodes */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse duration-4000"></div>
      <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse duration-3000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content Block */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900 text-primary dark:text-accent font-medium text-xs tracking-wide uppercase"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lookupTranslation('badgeTrust', language)}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-gray-950 dark:text-gray-50 tracking-tight leading-[1.1] ${
                language === 'ur' ? 'urdu-text py-2 text-5xl md:text-6xl text-right md:leading-normal' : ''
              }`}
            >
              {language === 'en' ? (
                <>
                  BARAKAT <span className="text-primary dark:text-accent">MEDICAL</span> STORE
                </>
              ) : (
                <>
                  برکت <span className="text-primary dark:text-accent">میڈیکل</span> سٹور
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-lg md:text-xl font-bold text-primary dark:text-accent tracking-wide ${
                language === 'ur' ? 'urdu-text text-xl py-1 text-right' : ''
              }`}
            >
              {lookupTranslation('heroTagline', language)}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`text-gray-600 dark:text-gray-400 max-w-2xl text-base ${
                language === 'ur' ? 'urdu-text text-[17px] leading-relaxed py-1 text-right' : 'leading-relaxed'
              }`}
            >
              {lookupTranslation('heroSub', language)}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`flex flex-wrap gap-4 pt-2 items-center ${language === 'ur' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <button
                onClick={() => scrollToSection('pos-testbed')}
                className="group inline-flex items-center gap-2 bg-primary hover:bg-primary-hover active:scale-95 text-white font-semibold px-6 py-3.5 rounded-xl text-base shadow-lg shadow-primary/20 transition-all cursor-pointer"
              >
                <span>{lookupTranslation('getStarted', language)}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={openDemoModal}
                className="inline-flex items-center gap-2 border border-gray-300 hover:border-primary/50 dark:border-gray-800 dark:hover:border-accent/50 text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-900 active:scale-95 font-semibold px-6 py-3.5 rounded-xl text-base transition-all cursor-pointer"
              >
                <Play className="h-4.5 w-4.5 text-primary dark:text-accent fill-primary/10 dark:fill-accent/10" />
                <span>{lookupTranslation('bookDemo', language)}</span>
              </button>
            </motion.div>
          </div>

          {/* Interactive Hero Preview Graphic */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-md p-6 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 shadow-2xl backdrop-blur-md overflow-hidden animate-float"
            >
              {/* Corner Accent badge */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>

              {/* Fake Clinical Active Dispensing Header */}
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      System Status
                    </h4>
                    <span className="text-sm font-bold text-gray-900 dark:text-gray-100 font-mono">
                      STORE_ACTIVE_ONLINE
                    </span>
                  </div>
                </div>
                <Activity className="h-5 w-5 text-primary" />
              </div>

              {/* Dynamic Telemetry Graph Bars */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1.5">
                    <span>QUETTA DEMAND METRIC</span>
                    <span className="text-primary font-mono font-semibold">98.4%</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-900 h-2.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '98.4%' }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="bg-primary h-full rounded-full"
                    ></motion.div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1.5">
                    <span>MEDICINE STORAGE ACCURACY</span>
                    <span className="text-accent font-mono font-semibold">100%</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-900 h-2.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1.5, delay: 0.7 }}
                      className="bg-accent h-full rounded-full"
                    ></motion.div>
                  </div>
                </div>

                {/* Simulated Quick Action widget inside Hero */}
                <div className="rounded-2xl bg-slate-50 dark:bg-gray-900/40 p-4 border border-slate-100 dark:border-gray-800/80">
                  <h5 className="text-xs font-bold text-gray-700 dark:text-gray-300 tracking-wider uppercase mb-2">
                    Current Safety Audit
                  </h5>
                  <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                    <ShieldAlert className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      Smart Drug safety engines primed. Over-the-counter conflict alerts configured in English & Urdu fallbacks.
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Counter Stats Section Floating Underneath */}
            <div className="w-full mt-8 grid grid-cols-3 gap-3">
              {[
                { count: `${medCount}+`, label: 'totalMedicines', desc: 'Active Formulary' },
                { count: `${patientCount}+`, label: 'dailyPatients', desc: 'Quetta Residents' },
                { count: `${yearsCount}+`, label: 'yearsService', desc: 'Trust & Safety' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="p-3 text-center border border-gray-100 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-950/50 shadow-sm"
                >
                  <span className="block font-display font-black text-xl lg:text-2xl text-primary dark:text-accent font-mono">
                    {stat.count}
                  </span>
                  <span className={`block text-[11px] font-bold text-gray-950 dark:text-gray-100 tracking-tight mt-1 ${
                    language === 'ur' ? 'urdu-text text-base leading-none py-0.5' : ''
                  }`}>
                    {lookupTranslation(stat.label as any, language)}
                  </span>
                  <span className="block text-[9px] text-gray-400 uppercase tracking-widest mt-0.5">
                    {stat.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
