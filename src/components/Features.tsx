/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Users,
  Package,
  ShieldAlert,
  BarChart3,
  MessageSquare,
} from 'lucide-react';
import { Language } from '../types';
import { lookupTranslation } from '../translations';

interface FeaturesProps {
  language: Language;
}

export default function Features({ language }: FeaturesProps) {
  const featuresList = [
    {
      icon: FileText,
      title: 'featRxTitle' as const,
      desc: 'featRxDesc' as const,
      color: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900',
    },
    {
      icon: Users,
      title: 'featPatientTitle' as const,
      desc: 'featPatientDesc' as const,
      color: 'bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 border-teal-100 dark:border-teal-900',
    },
    {
      icon: Package,
      title: 'featInvTitle' as const,
      desc: 'featInvDesc' as const,
      color: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900',
    },
    {
      icon: ShieldAlert,
      title: 'featInteractionTitle' as const,
      desc: 'featInteractionDesc' as const,
      color: 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900',
    },
    {
      icon: BarChart3,
      title: 'featSalesTitle' as const,
      desc: 'featSalesDesc' as const,
      color: 'bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-300 border-teal-100 dark:border-teal-900',
    },
    {
      icon: MessageSquare,
      title: 'featRefillTitle' as const,
      desc: 'featRefillDesc' as const,
      color: 'bg-emerald-50 dark:bg-emerald-950/20 text-primary dark:text-accent border-emerald-100 dark:border-emerald-900',
    },
  ];

  const parentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 20 } },
  };

  return (
    <section
      id="features"
      className="py-20 md:py-24 border-y border-gray-100 dark:border-gray-950 bg-slate-50/50 dark:bg-gray-900/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className={`font-display font-extrabold text-3xl sm:text-4xl text-gray-950 dark:text-gray-50 tracking-tight ${
              language === 'ur' ? 'urdu-text text-4xl' : ''
            }`}
          >
            {lookupTranslation('featuresTitle', language)}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-gray-600 dark:text-gray-400 text-base md:text-lg ${
              language === 'ur' ? 'urdu-text text-[17px] leading-relaxed' : ''
            }`}
          >
            {lookupTranslation('featuresSub', language)}
          </motion.p>
        </div>

        {/* Features Staggered Grid */}
        <motion.div
          variants={parentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuresList.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                variants={childVariants}
                whileHover={{ y: -6, boxShadow: '0 10px 25px -5px rgba(15, 110, 86, 0.08)' }}
                className="group flex flex-col p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-sm hover:border-primary/20 dark:hover:border-accent/20 transition-all duration-300"
              >
                {/* Icon Circle */}
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center border shrink-0 ${feature.color} mb-5 group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex-1 space-y-2">
                  <h3 className={`font-display font-bold text-lg text-gray-900 dark:text-gray-100 ${
                    language === 'ur' ? 'urdu-text text-xl leading-normal py-0.5 text-right' : ''
                  }`}>
                    {lookupTranslation(feature.title, language)}
                  </h3>
                  
                  <p className={`text-sm text-gray-600 dark:text-gray-400 ${
                    language === 'ur' ? 'urdu-text text-[15px] leading-relaxed py-0.5 text-right' : 'leading-relaxed'
                  }`}>
                    {lookupTranslation(feature.desc, language)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
