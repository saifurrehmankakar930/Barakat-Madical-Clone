/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Store, Phone, X, Sparkles, CheckCircle2, Languages, Moon, Sun } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import InteractivePOS from './components/InteractivePOS';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ToastContainer, { ToastItem } from './components/Toast';
import { Theme, Language } from './types';
import { lookupTranslation } from './translations';

export default function App() {
  // Global Theme & Language bindings (with localStorage persistence)
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('barakat_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light'; // Default to beautiful clean light mode
  });

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('barakat_lang');
    if (saved === 'ur' || saved === 'en') return saved;
    return 'en';
  });

  // Toasts state manager
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Demo Booking Modal State
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoSuccess, setDemoSuccess] = useState(false);
  const [demoStoreName, setDemoStoreName] = useState('');
  const [demoOwnerName, setDemoOwnerName] = useState('');
  const [demoWhatsapp, setDemoWhatsapp] = useState('');
  const [demoSlot, setDemoSlot] = useState('morning');

  // Apply dark class to document root
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('barakat_theme', theme);
  }, [theme]);

  // Persist language
  useEffect(() => {
    localStorage.setItem('barakat_lang', language);
  }, [language]);

  // Toast dispatch engine
  const triggerToast = (title: string, message: string, type: ToastItem['type'] = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Handle book a demo submit
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoStoreName || !demoOwnerName || !demoWhatsapp) return;

    setDemoSuccess(true);
    triggerToast(
      language === 'en' ? 'Demo Scheduled!' : 'ڈیمو بکنک مکمل',
      `Demo request registered for "${demoStoreName}". An engineer will reach out to schedule your onboarding.`,
      'success'
    );
  };

  const resetDemoForm = () => {
    setDemoModalOpen(false);
    setDemoSuccess(false);
    setDemoStoreName('');
    setDemoOwnerName('');
    setDemoWhatsapp('');
    setDemoSlot('morning');
  };

  return (
    <div className={`min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 font-sans antialiased selection:bg-primary/20 transition-colors duration-300`}>
      {/* Primary Sticky Header */}
      <Navbar
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
        scrollToSection={scrollToSection}
      />

      <main>
        {/* Hero Section */}
        <Hero
          language={language}
          scrollToSection={scrollToSection}
          openDemoModal={() => setDemoModalOpen(true)}
        />

        {/* Features Grids */}
        <Features language={language} />

        {/* Interactive Steps timeline */}
        <HowItWorks language={language} />

        {/* Crown Jewel: Live Interactive POS & Database testbed */}
        <InteractivePOS
          language={language}
          triggerToast={triggerToast}
        />

        {/* Testimonials */}
        <Testimonials language={language} />

        {/* Subscriptions Pricing */}
        <Pricing
          language={language}
          scrollToSection={scrollToSection}
        />

        {/* Map & Feedback inquiries form */}
        <ContactSection
          language={language}
          triggerToast={triggerToast}
        />
      </main>

      {/* Global compliance footer */}
      <Footer
        language={language}
        scrollToSection={scrollToSection}
      />

      {/* Reusable Toasts rendering overlay */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* RENDER MODAL: Book a Demo */}
      <AnimatePresence>
        {demoModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetDemoForm}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            ></motion.div>

            {/* Dialog Panel container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-850 p-6 md:p-8 shadow-2xl overflow-hidden text-left"
            >
              {/* Close Button */}
              <button
                onClick={resetDemoForm}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {!demoSuccess ? (
                /* Interactive Schedule Form */
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900 text-primary dark:text-accent font-semibold text-xs tracking-wider uppercase">
                      <Sparkles className="h-3 w-3" />
                      <span>Free Virtual Setup Demo</span>
                    </div>

                    <h3 className={`font-display font-black text-2xl text-gray-950 dark:text-gray-50 pt-2 ${
                      language === 'ur' ? 'urdu-text text-3xl leading-snug' : ''
                    }`}>
                      {language === 'en' ? 'Book your Pharmacy POS Demo' : 'مفت سوفٹویئر ڈیمو بک کریں'}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      See Barakat POS live on desktop and schedule a setup consultation for your medical store.
                    </p>
                  </div>

                  <div className="space-y-3 font-sans">
                    {/* Store Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                        Pharmacy / Store Name
                      </label>
                      <div className="relative">
                        <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Quetta Medical Junction"
                          value={demoStoreName}
                          onChange={(e) => setDemoStoreName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-850 rounded-xl text-xs text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    {/* Owner Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                        Your Name
                      </label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Dr. Zia ul Haq"
                          value={demoOwnerName}
                          onChange={(e) => setDemoOwnerName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-850 rounded-xl text-xs text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    {/* WhatsApp */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                        WhatsApp Number (for schedule links)
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. +92 333 7812345"
                          value={demoWhatsapp}
                          onChange={(e) => setDemoWhatsapp(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-850 rounded-xl text-xs text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    {/* Preferred Slot */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                        Preferred Call Window
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: 'morning', label: 'Morning Slot', desc: '10 AM - 1 PM' },
                          { id: 'evening', label: 'Evening Slot', desc: '4 PM - 8 PM' },
                        ].map((slot) => (
                          <div
                            key={slot.id}
                            onClick={() => setDemoSlot(slot.id)}
                            className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${
                              demoSlot === slot.id
                                ? 'border-primary bg-primary/5 text-primary dark:border-accent dark:bg-accent/5 dark:text-accent font-semibold'
                                : 'border-gray-200 dark:border-gray-800 hover:bg-slate-50 dark:hover:bg-gray-900'
                            }`}
                          >
                            <span className="block text-xs">{slot.label}</span>
                            <span className="block text-[9px] text-gray-400 font-mono mt-0.5">{slot.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-hover active:scale-98 text-white font-semibold py-4 rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-lg shadow-primary/10 transition-all flex items-center justify-center gap-2"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Confirm Slot Booking</span>
                  </button>
                </form>
              ) : (
                /* Success booking message modal content */
                <div className="text-center py-6 space-y-4">
                  <div className="h-14 w-14 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-150">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-black text-xl text-gray-950 dark:text-gray-50">
                      Booking Confirmed!
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                      Assalam-o-Alaikum! We have reserved your setup slot. A member of Barakat Medical's integration department will contact you over WhatsApp shortly.
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 dark:bg-gray-900/40 rounded-2xl border border-slate-100 dark:border-gray-800/80 max-w-xs mx-auto text-left space-y-1 font-sans text-xs">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Summary</span>
                    <span className="block font-bold truncate text-gray-950 dark:text-gray-50">🏢 {demoStoreName}</span>
                    <span className="block text-gray-500">👤 {demoOwnerName} ({demoWhatsapp})</span>
                    <span className="block text-accent font-bold mt-1 uppercase text-[10px] tracking-wider">
                      📅 window: {demoSlot === 'morning' ? 'Morning Slot (10 AM - 1 PM)' : 'Evening Slot (4 PM - 8 PM)'}
                    </span>
                  </div>

                  <button
                    onClick={resetDemoForm}
                    className="bg-primary hover:bg-primary-hover text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>



      {/* Floating Action Button - WhatsApp Onboarding */}
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/922824200"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-transform duration-300"
        title="Chat on WhatsApp / واٹس ایپ پر رابطہ کریں"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.415 0 0 0 12.05 0C5.414 0 .004 5.408 0 12.044c0 2.123.542 4.195 1.571 6.037L0 24l6.105-1.602a11.834 11.834 0 0 0 5.937 1.606h.005c6.637 0 12.05-5.408 12.05-12.046a11.81 11.81 0 0 0-3.546-8.414z"/>
        </svg>
      </motion.a>

    </div>
  );
}
