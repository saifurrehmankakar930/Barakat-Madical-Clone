/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ShoppingCart,
  UserPlus,
  AlertOctagon,
  Clock,
  Plus,
  Minus,
  CheckCircle,
  TrendingUp,
  Receipt,
  User,
  Trash2,
  Lock,
} from 'lucide-react';
import { Patient, InventoryItem, Sale, Prescription, Language } from '../types';
import { dbService, isSupabaseConfigured } from '../db';
import { lookupTranslation } from '../translations';
import { ToastItem } from './Toast';

interface InteractivePOSProps {
  language: Language;
  triggerToast: (title: string, message: string, type: ToastItem['type']) => void;
}

export default function InteractivePOS({ language, triggerToast }: InteractivePOSProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // UI Panels state
  const [selectedPatientId, setSelectedPatientId] = useState<string>('direct_counter');
  
  // POS Cart State
  const [cart, setCart] = useState<{ item: InventoryItem; qty: number }[]>([]);

  // Register Patient Form State
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientAllergies, setPatientAllergies] = useState('');

  // Drug inventory add form
  const [showAddPatient, setShowAddPatient] = useState(false);

  // Load records on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const invData = await dbService.getInventory();
      const ptData = await dbService.getPatients();
      const rxData = await dbService.getPrescriptions();
      const salesData = await dbService.getSales();
      
      setInventory(invData);
      setPatients(ptData);
      setPrescriptions(rxData);
      setSales(salesData);
    } catch (e) {
      console.error("Failed to load records", e);
    }
  };

  // Filter inventory
  const filteredInventory = inventory.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  // Calculate Cart Total
  const cartTotal = cart.reduce((total, line) => total + line.item.price * line.qty, 0);

  // Check for allergy warnings!
  const selectedPatient = patients.find((p) => p.id === selectedPatientId);
  const patientAllergyList = selectedPatient?.allergies?.toLowerCase() || '';
  
  // Identify if any contraindicated medicine is in the cart
  // For safety demo: Patient 'Zia-ul-Haq Baloch' is allergic to 'Penicillin'.
  // Augmentin contains Penicillin, Amoxicillin is a penicillin-based drug
  const allergyWarning = (() => {
    if (!selectedPatient || !selectedPatient.allergies || selectedPatient.allergies.toLowerCase() === 'none') {
      return null;
    }
    
    const allergen = selectedPatient.allergies.toLowerCase();
    
    // Check if any drug in cart contains penicillin features when patient is penicillin-allergic
    if (allergen.includes('penicillin')) {
      const triggers = cart.filter(
        line => line.item.name.toLowerCase().includes('augmentin') || 
                line.item.name.toLowerCase().includes('amoxicillin')
      );
      if (triggers.length > 0) {
        return {
          allergy: selectedPatient.allergies,
          contraindicated: triggers.map(t => t.item.name).join(', '),
        };
      }
    }
    
    // Sulfonamide check
    if (allergen.includes('sulfa')) {
      const triggers = cart.filter(line => line.item.category.toLowerCase().includes('sulfa'));
      if (triggers.length > 0) {
        return {
          allergy: selectedPatient.allergies,
          contraindicated: triggers.map(t => t.item.name).join(', '),
        };
      }
    }
    
    return null;
  })();

  const handleAddToCart = (item: InventoryItem) => {
    if (item.stock <= 0) {
      triggerToast(
        language === 'en' ? 'Stock Depleted' : 'اسٹاک ختم ہو گیا ہے',
        `"${item.name}" ${language === 'en' ? 'is currently out of stock.' : 'اس وقت دستیاب نہیں ہے۔'}`,
        'error'
      );
      return;
    }

    const existing = cart.find((line) => line.item.id === item.id);
    if (existing) {
      if (existing.qty >= item.stock) {
        triggerToast(
          language === 'en' ? 'Incomplete Allocation' : 'ناکافی اسٹاک',
          `${language === 'en' ? 'Cannot allocate more than available stock limit' : 'دستیاب اسٹاک سے زیادہ بل نہیں کیا جا سکتا۔'} (${item.stock} max).`,
          'warning'
        );
        return;
      }
      setCart(
        cart.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      );
    } else {
      setCart([...cart, { item, qty: 1 }]);
    }

    triggerToast(
      language === 'en' ? 'Added to Cart' : 'فہرست میں شامل کیا گیا',
      `"${item.name}" ${language === 'en' ? 'added to your dispense terminal.' : 'بل میں شامل کر دیا گیا ہے۔'}`,
      'success'
    );
  };

  const handleUpdateQty = (itemId: string, direction: 'up' | 'down') => {
    const line = cart.find(l => l.item.id === itemId);
    if (!line) return;

    if (direction === 'down') {
      if (line.qty <= 1) {
        setCart(cart.filter(l => l.item.id !== itemId));
      } else {
        setCart(cart.map(l => l.item.id === itemId ? { ...l, qty: l.qty - 1 } : l));
      }
    } else {
      if (line.qty >= line.item.stock) {
        triggerToast(
          language === 'en' ? 'Incomplete Allocation' : 'ناکافی اسٹاک',
          `${language === 'en' ? 'No additional pills available' : 'اضافی خوراک میسر نہیں ہے۔'}`,
          'warning'
        );
        return;
      }
      setCart(cart.map(l => l.item.id === itemId ? { ...l, qty: l.qty + 1 } : l));
    }
  };

  const handleRemoveItem = (itemId: string) => {
    setCart(cart.filter(l => l.item.id !== itemId));
  };

  const handleRegisterPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    try {
      const added = await dbService.addPatient({
        name: patientName.trim(),
        phone: patientPhone.trim() || '+92-300-0000000',
        allergies: patientAllergies.trim() || 'None',
      });

      setPatients([added, ...patients]);
      setSelectedPatientId(added.id);
      
      triggerToast(
        language === 'en' ? 'Patient Registered' : 'مریض رجسٹر ہو گیا',
        `"${added.name}" ${language === 'en' ? 'successfully added with database ID.' : 'کے نام سے ڈیٹا بیس میں محفوظ کیا گیا۔'}`,
        'success'
      );

      // Clean form
      setPatientName('');
      setPatientPhone('');
      setPatientAllergies('');
      setShowAddPatient(false);
    } catch {
      triggerToast('Error', 'Failed to register the patient profile.', 'error');
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    // Check allergy block confirmation (simulate safety override or warning)
    if (allergyWarning) {
      triggerToast(
        language === 'en' ? 'Safety Blocking Action' : 'طبی الرٹ بلاکنگ',
        language === 'en' 
          ? `Allergy Warning active. Resolve selected drug allergens before dispensing!`
          : `الرجی کا الرٹ فعال ہے! دوا جاری کرنے سے پہلے تصدیق کریں!`,
        'error'
      );
      return;
    }

    try {
      const patientLabel = selectedPatientId === 'direct_counter' 
        ? (language === 'en' ? 'Direct Counter Sale' : 'کاؤنٹر نقد فروخت')
        : (patients.find(p => p.id === selectedPatientId)?.name || 'Direct Patient');

      const saleItems = cart.map(l => ({
        medicine_name: l.item.name,
        quantity: l.qty,
        price: l.item.price,
      }));

      const newSale = await dbService.recordSale({
        patient_id: selectedPatientId === 'direct_counter' ? undefined : selectedPatientId,
        patient_name: patientLabel,
        items: saleItems,
        total: cartTotal,
      });

      // Show receipt notification
      triggerToast(
        language === 'en' ? 'Sale Dispatched Successfully' : 'سیل کامیابی سے درج مکمل',
        `${language === 'en' ? 'Stock debited. Total invoice:' : 'میڈیسن اسٹاک کم کیا گیا۔ کل بل:'} PKR ${cartTotal.toLocaleString()}`,
        'success'
      );

      // Clear Cart & refresh data
      setCart([]);
      loadData();
    } catch {
      triggerToast('Error', 'Failed to record the payment process.', 'error');
    }
  };

  const getStockBadge = (item: InventoryItem) => {
    if (item.stock === 0) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200 dark:border-rose-900">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
          {language === 'en' ? lookupTranslation('statusOutOfStock', language) : 'اسٹاک ختم'}
        </span>
      );
    }
    if (item.stock <= item.reorder_level) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-250 dark:border-amber-900">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
          {language === 'en' ? lookupTranslation('statusLowStock', language) : 'کم اسٹاک'} ({item.stock})
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 animate-fade">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
        {language === 'en' ? lookupTranslation('statusInStock', language) : 'اسٹاک دستیاب'} ({item.stock})
      </span>
    );
  };

  return (
    <section id="pos-testbed" className="py-20 bg-slate-50 dark:bg-gray-950/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Connection status header bar */}
        <div className="mb-10 w-full rounded-2xl p-4 bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/40 flex flex-wrap gap-4 items-center justify-between text-left">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-lg select-none">
              ℹ️
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-800 dark:text-emerald-300">
                {isSupabaseConfigured ? '⚡ SUPABASE CONNECTED' : '📲 LOCAL DEMO SANDBOX'}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {isSupabaseConfigured 
                  ? 'All records are being synchronized live to your Supabase tables in the cloud.' 
                  : 'Running in high-fidelity browser database. Everything updates locally as you test dispensing workflows!'}
              </p>
            </div>
          </div>
          <button 
            onClick={() => {
              dbService.resetToDefaults();
              loadData();
              setCart([]);
              triggerToast('Demo Reset Completed', 'Seeded pharmacy database restored to default configurations.', 'info');
            }}
            className="text-xs bg-white dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 px-3 py-1.5 rounded-lg text-slate-700 dark:text-slate-300 font-bold tracking-wide transition-colors cursor-pointer"
          >
            Reset Seed Data / ری سیٹ کریں
          </button>
        </div>

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <h2 className={`font-display font-black text-3xl sm:text-4xl text-gray-950 dark:text-gray-50 tracking-tight ${
            language === 'ur' ? 'urdu-text text-4xl' : ''
          }`}>
            {lookupTranslation('posPanelTitle', language)}
          </h2>
          <p className={`text-gray-600 dark:text-gray-400 text-sm md:text-base ${
            language === 'ur' ? 'urdu-text text-[15px]' : ''
          }`}>
            {lookupTranslation('posPanelSub', language)}
          </p>
        </div>

        {/* Core POS Sandbox Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Cart and Patient Manager (POS desk) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Dispense desk card */}
            <div className="border border-gray-200 dark:border-gray-800 rounded-3xl bg-white dark:bg-gray-950 p-6 shadow-md shadow-slate-100 dark:shadow-none text-left relative overflow-hidden">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingCart className="h-5 w-5 text-primary" />
                <h3 className={`font-display font-extrabold text-lg text-gray-900 dark:text-gray-100 ${
                  language === 'ur' ? 'urdu-text text-xl' : ''
                }`}>
                  {lookupTranslation('cartTitle', language)}
                </h3>
              </div>

              {/* Patient selection field */}
              <div className="space-y-1.5 mb-5 font-sans">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                  {lookupTranslation('cartSelectPatient', language)}
                </label>
                <div className="flex gap-2">
                  <select
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                    className="flex-1 bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2.5 text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 font-sans cursor-pointer"
                  >
                    <option value="direct_counter">
                      {lookupTranslation('directCounterSale', language)}
                    </option>
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        👤 {p.name} {p.allergies && p.allergies !== 'None' ? `(Allergic: ${p.allergies})` : ''}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => setShowAddPatient(!showAddPatient)}
                    className="bg-primary/10 hover:bg-primary/25 text-primary p-2.5 rounded-xl border border-primary/20 dark:border-primary/10 transition-colors cursor-pointer"
                    title="Register New Patient / نیا مریض شامل کریں"
                  >
                    <UserPlus className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Sub-Form to Register Patient */}
              <AnimatePresence>
                {showAddPatient && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleRegisterPatient}
                    className="border border-emerald-100 dark:border-gray-800 rounded-2xl bg-emerald-50/20 dark:bg-emerald-950/10 p-4 mb-5 space-y-3 overflow-hidden text-sm"
                  >
                    <h4 className="font-bold text-xs text-primary uppercase tracking-wider">
                      {lookupTranslation('patientAllergies', language) ? 'مریض کی رجسٹریشن' : 'New Patient registration'}
                    </h4>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <input
                          type="text"
                          required
                          placeholder={lookupTranslation('patientName', language)}
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-2.5 py-1.5 text-xs text-gray-800 dark:text-gray-200"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Phone / فون"
                          value={patientPhone}
                          onChange={(e) => setPatientPhone(e.target.value)}
                          className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-2.5 py-1.5 text-xs text-gray-800 dark:text-gray-200"
                        />
                      </div>
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder="Allergies (e.g., Penicillin, Sulfa) / الرجی"
                        value={patientAllergies}
                        onChange={(e) => setPatientAllergies(e.target.value)}
                        className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-2.5 py-1.5 text-xs text-gray-800 dark:text-gray-200"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-hover text-white text-xs font-semibold py-1.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                    >
                      {lookupTranslation('patientCreateBtn', language)}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Failsafe Allergy Warning Panel */}
              <AnimatePresence>
                {allergyWarning && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3.5 mb-5 rounded-xl border border-rose-250 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200 flex items-start gap-2.5 text-xs font-sans shadow-md"
                  >
                    <AlertOctagon className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5 animate-bounce" />
                    <div className="text-left space-y-1">
                      <h5 className="font-bold text-rose-950 dark:text-rose-100 uppercase tracking-wider flex items-center gap-1.5">
                        <span>{lookupTranslation('allergyWarningHeader', language)}</span>
                      </h5>
                      <p className="opacity-90">
                        {lookupTranslation('allergyWarningText', language)
                          .replace('{allergy}', allergyWarning.allergy)
                          .replace('{contraindicated}', allergyWarning.contraindicated)}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Current Cart Lines */}
              <div className="space-y-3 mb-6 relative min-h-[160px] flex flex-col justify-between">
                {cart.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
                    <ShoppingCart className="h-8 w-8 text-gray-300 dark:text-gray-700 mb-2" />
                    <p className={`text-xs text-gray-400 dark:text-gray-500 max-w-xs ${
                      language === 'ur' ? 'urdu-text' : ''
                    }`}>
                      {lookupTranslation('emptyCart', language)}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                    {cart.map((line) => (
                      <div
                        key={line.item.id}
                        className="flex items-center justify-between p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-slate-50/50 dark:bg-gray-900/10 text-xs"
                      >
                        <div className="flex-1 min-w-0 pr-2">
                          <h4 className="font-bold text-gray-900 dark:text-gray-100 truncate">
                            {line.item.name}
                          </h4>
                          <span className="text-[10px] text-gray-400 block uppercase tracking-wider mt-0.5">
                            {line.item.category} • PKR {line.item.price} pkt
                          </span>
                        </div>

                        {/* Qty controller buttons */}
                        <div className="flex items-center gap-2 pr-3">
                          <button
                            onClick={() => handleUpdateQty(line.item.id, 'down')}
                            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 p-1 rounded-md cursor-pointer shrink-0"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-bold text-sm w-4 text-center text-gray-800 dark:text-gray-200">
                            {line.qty}
                          </span>
                          <button
                            onClick={() => handleUpdateQty(line.item.id, 'up')}
                            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 p-1 rounded-md cursor-pointer shrink-0"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="text-right font-semibold pr-3 text-gray-900 dark:text-gray-100 font-mono">
                          PKR {(line.item.price * line.qty).toLocaleString()}
                        </div>

                        <button
                          onClick={() => handleRemoveItem(line.item.id)}
                          className="text-gray-400 hover:text-rose-500 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Invoice Summary and Checkout CTA */}
              {cart.length > 0 && (
                <div className="border-t border-gray-100 dark:border-gray-800 pt-5 space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                      {language === 'en' ? 'PAYABLE TOTAL' : 'کل واجب الادا رقم'}
                    </span>
                    <span className="text-2xl font-black text-gray-950 dark:text-gray-50 font-mono">
                      PKR {cartTotal.toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={!!allergyWarning}
                    className={`w-full py-4 px-4 rounded-xl text-base font-bold text-white shadow-lg transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2 ${
                      allergyWarning 
                        ? 'bg-gray-300 dark:bg-gray-800 cursor-not-allowed opacity-50' 
                        : 'bg-primary hover:bg-primary-hover text-white shadow-primary/20'
                    }`}
                  >
                    <Receipt className="h-5 w-5" />
                    <span className={language === 'ur' ? 'urdu-text text-base' : ''}>
                      {lookupTranslation('completeSaleBtn', language)}
                    </span>
                  </button>
                </div>
              )}
            </div>
            
          </div>

          {/* RIGHT COLUMN: Interactive inventory dashboard list */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Inventory table */}
            <div className="border border-gray-200 dark:border-gray-800 rounded-3xl bg-white dark:bg-gray-950 p-6 shadow-md shadow-slate-100 dark:shadow-none overflow-hidden flex flex-col h-full">
              
              {/* Table search filters */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className={`font-display font-extrabold text-lg text-gray-900 dark:text-gray-100 ${
                    language === 'ur' ? 'urdu-text text-xl' : ''
                  }`}>
                    {lookupTranslation('invTitle', language)}
                  </h3>
                  <span className="text-xs text-gray-400 uppercase tracking-wider block mt-0.5">
                    Quetta Central Storage Stock check
                  </span>
                </div>

                <div className="relative min-w-[240px]">
                  <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder={lookupTranslation('invSearchPlaceholder', language)}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-xs text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white"
                  />
                </div>
              </div>

              {/* Data Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[500px]">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-800 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                      <th className="py-3 px-3">{lookupTranslation('invColName', language)}</th>
                      <th className="py-3 px-3">{lookupTranslation('invColCat', language)}</th>
                      <th className="py-3 px-3">{lookupTranslation('invColPrice', language)}</th>
                      <th className="py-3 px-3 text-center">{lookupTranslation('invColStatus', language)}</th>
                      <th className="py-3 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-gray-900 text-xs font-sans">
                    {filteredInventory.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/50 dark:hover:bg-gray-900/10 transition-colors"
                      >
                        <td className="py-3 px-3">
                          <span className="block font-bold text-gray-950 dark:text-gray-100">{item.name}</span>
                          <span className="block text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">
                            EXP: {item.expiry_date}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 dark:bg-gray-900 border border-slate-100 dark:border-gray-850 text-[10px] text-gray-500 font-mono">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-semibold text-gray-900 dark:text-gray-100 font-mono">
                          PKR {item.price} pkt
                        </td>
                        <td className="py-3 px-3 text-center">
                          {getStockBadge(item)}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={() => handleAddToCart(item)}
                            disabled={item.stock === 0}
                            className={`p-1.5 px-3 rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                              item.stock === 0
                                ? 'bg-gray-50 text-gray-300 border-gray-150 cursor-not-allowed dark:bg-gray-900 dark:border-gray-800 dark:text-gray-700'
                                : 'bg-primary/5 border-primary/20 text-primary hover:bg-primary hover:text-white hover:shadow-sm'
                            }`}
                          >
                            ➕ {lookupTranslation('addToCart', language)}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

            {/* Sub-Card: Live Sales Dispatch Logs */}
            <div className="border border-gray-200 dark:border-gray-800 rounded-3xl bg-white dark:bg-gray-950 p-6 shadow-md shadow-slate-100 dark:shadow-none text-left">
              <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-accent animate-pulse" />
                  <h4 className="font-display font-bold text-base text-gray-900 dark:text-gray-100">
                    Live Dispatched Invoices log
                  </h4>
                </div>
                <TrendingUp className="h-4.5 w-4.5 text-accent" />
              </div>

              {/* Transactions log list */}
              <div className="space-y-3 max-h-[185px] overflow-y-auto pr-1 font-mono text-xs text-gray-500">
                {sales.map((sale) => (
                  <div
                    key={sale.id}
                    className="flex justify-between items-start p-2.5 rounded-xl border border-gray-50 dark:border-gray-900 bg-slate-50/20 dark:bg-gray-900/5 hover:border-gray-200 dark:hover:border-gray-800 transition-colors"
                  >
                    <div>
                      <div className="flex gap-2 items-center">
                        <span className="font-bold text-gray-800 dark:text-gray-200 text-xs">
                          {sale.id.toUpperCase()}
                        </span>
                        <span className="text-[10px] bg-slate-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-gray-500 font-sans">
                          {sale.patient_name}
                        </span>
                      </div>
                      <span className="text-[9px] text-gray-400 mt-1 block">
                        {sale.items.map(i => `${i.quantity}x ${i.medicine_name}`).join(', ')}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-black text-gray-800 dark:text-gray-200 block text-xs">
                        PKR {sale.total.toLocaleString()}
                      </span>
                      <span className="text-[9px] text-gray-400">
                        {new Date(sale.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
