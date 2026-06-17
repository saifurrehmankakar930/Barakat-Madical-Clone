/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Pill, Languages, Sun, Moon } from 'lucide-react';
import { Language, Theme } from '../types';
import { lookupTranslation } from '../translations';

interface NavbarProps {
  theme: Theme;
  setTheme: (t: Theme) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  scrollToSection: (id: string) => void;
}

export default function Navbar({
  theme,
  setTheme,
  language,
  setLanguage,
  scrollToSection,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'navHome' as const },
    { id: 'features', label: 'navFeatures' as const },
    { id: 'how-it-works', label: 'navHowItWorks' as const },
    { id: 'pos-testbed', label: 'adminConsole' as const }, // Dynamic Sandbox Link
    { id: 'pricing', label: 'navPricing' as const },
    { id: 'contact', label: 'navContact' as const },
  ];



  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-effect shadow-md py-3'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Title */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          >
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
              <Pill className="h-5 w-5 animate-pulse" />
            </div>
            <div className="text-left">
              <span className="block font-display font-extrabold text-lg text-gray-950 dark:text-gray-50 tracking-tight leading-none">
                {language === 'en' ? 'BARAKAT' : 'برکت'}
              </span>
              <span className="block text-xs font-semibold text-accent mt-0.5 tracking-widest uppercase">
                {language === 'en' ? 'MEDICAL STORE' : 'میڈیکل سٹور'}
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection(item.id);
                }}
                className={`font-medium text-sm transition-colors relative py-1 hover:text-primary dark:hover:text-accent cursor-pointer ${
                  language === 'ur' ? 'urdu-text text-base' : ''
                } text-gray-700 dark:text-gray-200`}
              >
                {lookupTranslation(item.label, language)}
              </button>
            ))}
          </nav>

          {/* Actions & Toggles */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
              className="p-2.5 rounded-xl border border-gray-200 hover:border-primary/30 dark:border-gray-800 dark:hover:border-accent/30 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold animate-fade"
              title="Change Language / زبان تبدیل کریں"
            >
              <Languages className="h-4 w-4 text-primary dark:text-accent" />
              <span className={language === 'en' ? 'font-sans' : 'urdu-text'}>
                {language === 'en' ? 'اردو' : 'English'}
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2.5 rounded-xl border border-gray-200 hover:border-primary/30 dark:border-gray-800 dark:hover:border-accent/30 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors cursor-pointer animate-fade"
              title="Toggle Dark Mode"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4 text-slate-700" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" />
              )}
            </button>

            {/* Sticky Get Started CTA */}
            <button
              onClick={() => scrollToSection('pos-testbed')}
              className="bg-primary hover:bg-primary-hover active:scale-95 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-primary/25 hover:shadow-primary/35 glow-primary cursor-pointer"
            >
              {lookupTranslation('getStarted', language)}
            </button>
          </div>

          {/* Mobile controls & toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
              className="p-2 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs font-semibold cursor-pointer"
            >
              {language === 'en' ? 'Urdu' : 'Eng'}
            </button>
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection(item.id);
                  }}
                  className={`block w-full text-left py-2 px-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors font-medium ${
                    language === 'ur' ? 'urdu-text text-base' : 'text-sm'
                  }`}
                >
                  {lookupTranslation(item.label, language)}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection('pos-testbed');
                  }}
                  className="bg-primary hover:bg-primary-hover text-white font-semibold py-2.5 px-4 rounded-xl text-center shadow-md shadow-primary/20 cursor-pointer text-sm"
                >
                  {lookupTranslation('getStarted', language)}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
