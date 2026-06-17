/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquareCode } from 'lucide-react';
import { Language } from '../types';
import { lookupTranslation } from '../translations';
import { dbService } from '../db';
import { ToastItem } from './Toast';

interface ContactSectionProps {
  language: Language;
  triggerToast: (title: string, message: string, type: ToastItem['type']) => void;
}

export default function ContactSection({ language, triggerToast }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;

    setLoading(true);
    try {
      await dbService.submitContactMessage({
        name: name.trim(),
        phone: phone.trim(),
        message: message.trim(),
      });

      triggerToast(
        language === 'en' ? 'Request Sent' : 'درخواست جمع کروائی گئی',
        `Thank you ${name}. ${
          language === 'en' 
            ? 'Our Quetta support office has registered your inquiry.' 
            : 'برکت میڈیکل سپورٹ ٹیم جلد آپ سے رابطہ کرے گی۔'
        }`,
        'success'
      );

      // Reset
      setName('');
      setPhone('');
      setMessage('');
    } catch {
      triggerToast('Submission Error', 'Failed to submit contact request.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
      
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/923337812345?text=Assalam%20o%20Alaikum%20Barakat%20Medical%20Store%2C%20I%20am%20inquiring%20about%20your%2520Pharmacy%20Management%20POS%20System."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] active:scale-95 text-white p-3.5 rounded-full shadow-2xl transition-all cursor-pointer flex items-center justify-center group"
        title="Chat on WhatsApp / واٹس ایپ پر بات کریں"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:pr-2 transition-all duration-300 font-sans text-xs font-bold uppercase tracking-wider block">
          Chat on WhatsApp
        </span>
        <MessageSquareCode className="h-6 w-6" />
      </a>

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
            {lookupTranslation('contactTitle', language)}
          </motion.h2>

          <p className={`text-gray-600 dark:text-gray-400 text-base md:text-lg ${
            language === 'ur' ? 'urdu-text text-[17px] leading-relaxed' : ''
          }`}>
            {lookupTranslation('contactSub', language)}
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Form left column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="border border-gray-200 dark:border-gray-850 rounded-3xl bg-white dark:bg-gray-950 p-6 md:p-8 shadow-sm">
              <h3 className={`font-display font-bold text-lg text-gray-900 dark:text-gray-100 text-left mb-6 ${
                language === 'ur' ? 'urdu-text text-xl text-right py-0.5' : ''
              }`}>
                {language === 'en' ? 'Send Demo Request' : 'پیغام یا معلومات ارسال کریں'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                      {lookupTranslation('cFormName', language)}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Zia Baloch"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                      {lookupTranslation('cFormPhone', language)}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +92 333 7812345"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    {lookupTranslation('cFormMsg', language)}
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder={language === 'en' ? "Tell us about your pharmacy store size or requirements..." : "اپنی فارمیسی کی ضروریات یہاں تحریر کریں..."}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-xs text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary-hover active:scale-98 text-white font-semibold py-3.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-md shadow-primary/15 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span className={language === 'ur' ? 'urdu-text text-sm' : ''}>
                        {lookupTranslation('cFormSubmit', language)}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Details & Map right column */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left justify-between">
            
            {/* Address fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/50 dark:bg-gray-900/15 p-6 rounded-3xl border border-gray-150 dark:border-gray-850">
              
              <div className="space-y-1">
                <div className="flex items-center gap-2 mb-2 text-primary font-bold">
                  <MapPin className="h-4.5 w-4.5 shrink-0" />
                  <span className="text-[10px] uppercase tracking-wider">
                    {lookupTranslation('cAddressTitle', language)}
                  </span>
                </div>
                <p className={`text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans ${
                  language === 'ur' ? 'urdu-text text-sm leading-relaxed' : ''
                }`}>
                  {lookupTranslation('cAddress', language)}
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <Phone className="h-4 w-4 shrink-0" />
                    <span className="text-[10px] uppercase tracking-wider">
                      {lookupTranslation('cPhone', language)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-mono font-bold">
                    +92-81-2824200 <br />
                    +92-333-7812345
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <Clock className="h-4 w-4 shrink-0" />
                    <span className="text-[10px] uppercase tracking-wider">
                      {lookupTranslation('cHours', language)}
                    </span>
                  </div>
                  <p className={`text-xs text-slate-700 dark:text-slate-300 font-semibold ${
                    language === 'ur' ? 'urdu-text text-sm leading-none' : ''
                  }`}>
                    {lookupTranslation('cHoursVal', language)}
                  </p>
                </div>
              </div>

            </div>

            {/* Interactive google map embedding */}
            <div className="flex-1 min-h-[250px] rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-hidden shadow-sm relative">
              <iframe
                title="Mizan Chowk Quetta Map location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1724.3807386047704!2d67.0116891!3d30.1981249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb14faf6be5d36b%3A0xb36b38da1529dfb!2sMizan%20Chowk%2C%20Quetta%2C%20Balochistan%2C%20Pakistan!5e0!3m2!1sen!2spk!4v1718556550000!5m2!1sen!2spk"
                className="absolute inset-0 w-full h-full border-y"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
