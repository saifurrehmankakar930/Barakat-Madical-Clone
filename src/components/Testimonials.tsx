/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { Language } from '../types';
import { lookupTranslation } from '../translations';

interface TestimonialsProps {
  language: Language;
}

export default function Testimonials({ language }: TestimonialsProps) {
  const testimonials = [
    {
      name: 't1Name' as const,
      role: 't1Role' as const,
      text: 't1Text' as const,
      initials: 'AB',
      color: 'bg-emerald-600',
    },
    {
      name: 't2Name' as const,
      role: 't2Role' as const,
      text: 't2Text' as const,
      initials: 'FS',
      color: 'bg-teal-650',
    },
    {
      name: 't3Name' as const,
      role: 't3Role' as const,
      text: 't3Text' as const,
      initials: 'HR',
      color: 'bg-primary',
    },
  ];

  return (
    <section id="testimonials" className="py-20 md:py-24 bg-white dark:bg-gray-950/20 border-t border-gray-100 dark:border-gray-950">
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
            {lookupTranslation('testimonialsTitle', language)}
          </motion.h2>

          <p className={`text-gray-600 dark:text-gray-400 text-base md:text-lg ${
            language === 'ur' ? 'urdu-text text-[17px] leading-relaxed' : ''
          }`}>
            {lookupTranslation('testimonialsSub', language)}
          </p>
        </div>

        {/* Testimonials List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col justify-between p-7 rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-950 shadow-sm relative hover:shadow-md hover:border-primary/20 dark:hover:border-accent/20 transition-all duration-300 text-left"
            >
              {/* Quote icon overlay background */}
              <Quote className="absolute right-6 top-6 h-10 w-10 text-gray-100 dark:text-gray-900 -z-0 pointer-events-none group-hover:text-primary/5 transition-colors" />

              <div className="space-y-4 relative z-10">
                {/* 5 Stars display in Row */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 text-amber-500 fill-amber-500 shrink-0" />
                  ))}
                </div>

                <p className={`text-gray-700 dark:text-gray-300 text-sm leading-relaxed ${
                  language === 'ur' ? 'urdu-text text-[15px] leading-relaxed text-right' : ''
                }`}>
                  {lookupTranslation(t.text, language)}
                </p>
              </div>

              {/* Author bio information card */}
              <div className="flex items-center gap-3.5 mt-6 border-t border-gray-100 dark:border-gray-900 pt-5 relative z-10">
                {/* Avatar Circles with Initials */}
                <div className={`h-11 w-11 rounded-full ${t.color} text-white font-black text-sm flex items-center justify-center shadow-inner shrink-0 tracking-wide select-none`}>
                  {t.initials}
                </div>

                <div className="min-w-0">
                  <h4 className={`font-bold text-sm text-gray-950 dark:text-gray-50 truncate ${
                    language === 'ur' ? 'urdu-text text-base leading-none py-0.5' : ''
                  }`}>
                    {lookupTranslation(t.name, language)}
                  </h4>
                  <span className={`block text-[11px] text-gray-400 font-semibold uppercase tracking-wider truncate mt-0.5 ${
                    language === 'ur' ? 'urdu-text text-xs leading-none mt-1' : ''
                  }`}>
                    {lookupTranslation(t.role, language)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
