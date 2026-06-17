/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Patient, Prescription, InventoryItem, Sale, ContactMessage } from './types';

// Check for environment keys
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

let supabase: SupabaseClient | null = null;
if (isSupabaseConfigured) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

// Pre-seeded records for beautiful, ready-to-use display & interactions
const DEFAULT_PATIENTS: Patient[] = [
  {
    id: '1',
    name: 'Zia-ul-Haq Baloch',
    phone: '+92 333 7812345',
    allergies: 'Penicillin',
    created_at: new Date('2026-01-10T12:00:00Z').toISOString(),
  },
  {
    id: '2',
    name: 'Sajid Khan Kakar',
    phone: '+92 300 9312345',
    allergies: 'Sulfa Drugs',
    created_at: new Date('2026-03-05T14:30:00Z').toISOString(),
  },
  {
    id: '3',
    name: 'Bibi Gul',
    phone: '+92 312 8223344',
    allergies: 'None',
    created_at: new Date('2026-05-15T09:15:00Z').toISOString(),
  },
];

const DEFAULT_INVENTORY: InventoryItem[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    category: 'Analgesic',
    stock: 150,
    expiry_date: '2027-12-31',
    reorder_level: 20,
    price: 15, // PKR per pill
  },
  {
    id: '2',
    name: 'Amoxicillin 250mg',
    category: 'Antibiotic',
    stock: 8,
    expiry_date: '2026-09-15',
    reorder_level: 15,
    price: 45, // PKR per capsule
  },
  {
    id: '3',
    name: 'Metformin 500mg',
    category: 'Antidiabetic',
    stock: 65,
    expiry_date: '2027-04-20',
    reorder_level: 10,
    price: 18, // PKR per pill
  },
  {
    id: '4',
    name: 'Cetirizine 10mg',
    category: 'Antihistamine',
    stock: 0,
    expiry_date: '2026-05-10',
    reorder_level: 10,
    price: 8, // PKR per pill
  },
  {
    id: '5',
    name: 'Omeprazole 20mg',
    category: 'Antacid',
    stock: 95,
    expiry_date: '2028-01-10',
    reorder_level: 15,
    price: 25, // PKR per capsule
  },
  {
    id: '6',
    name: 'Augmentin 375mg',
    category: 'Antibiotic/Penicillin',
    stock: 30,
    expiry_date: '2027-02-18',
    reorder_level: 12,
    price: 110, // PKR per tablet
  },
];

const DEFAULT_PRESCRIPTIONS: Prescription[] = [
  {
    id: '1',
    patient_id: '1',
    medicine: 'Augmentin 375mg',
    dosage: '1 Tablet twice a day for 7 days',
    refills: 0,
    status: 'Pending',
    created_at: new Date('2026-06-15T11:00:00Z').toISOString(),
  },
  {
    id: '2',
    patient_id: '2',
    medicine: 'Metformin 500mg',
    dosage: '1 Tablet twice daily with meals',
    refills: 2,
    status: 'Pending',
    created_at: new Date('2026-06-14T09:30:00Z').toISOString(),
  },
  {
    id: '3',
    patient_id: '3',
    medicine: 'Omeprazole 20mg',
    dosage: '1 Capsule thirty minutes before breakfast',
    refills: 1,
    status: 'Dispensed',
    created_at: new Date('2026-06-12T08:00:00Z').toISOString(),
  },
];

const DEFAULT_SALES: Sale[] = [
  {
    id: 's1',
    patient_id: '3',
    patient_name: 'Bibi Gul',
    items: [{ medicine_name: 'Omeprazole 20mg', quantity: 30, price: 25 }],
    total: 750,
    created_at: new Date('2026-06-12T08:00:00Z').toISOString(),
  },
  {
    id: 's2',
    patient_name: 'Direct Counter Sale',
    items: [
      { medicine_name: 'Paracetamol 500mg', quantity: 20, price: 15 },
      { medicine_name: 'Cetirizine 10mg', quantity: 10, price: 8 },
    ],
    total: 380,
    created_at: new Date('2026-06-15T16:45:00Z').toISOString(),
  },
];

// Helper to get from local storage or set defaults
const getLocalData = <T>(key: string, defaults: T[]): T[] => {
  const data = localStorage.getItem(`barakat_pos_${key}`);
  if (data) {
    try {
      return JSON.parse(data);
    } catch {
      return defaults;
    }
  }
  localStorage.setItem(`barakat_pos_${key}`, JSON.stringify(defaults));
  return defaults;
};

const saveLocalData = <T>(key: string, data: T[]): void => {
  localStorage.setItem(`barakat_pos_${key}`, JSON.stringify(data));
};

export const dbService = {
  // --- PATIENTS ---
  async getPatients(): Promise<Patient[]> {
    if (supabase) {
      const { data, error } = await supabase.from('patients').select('*').order('created_at', { ascending: false });
      if (!error && data) return data;
    }
    return getLocalData('patients', DEFAULT_PATIENTS);
  },

  async addPatient(patient: Omit<Patient, 'id' | 'created_at'>): Promise<Patient> {
    const newPatient: Patient = {
      ...patient,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
    };

    if (supabase) {
      const { data, error } = await supabase.from('patients').insert([newPatient]).select();
      if (!error && data && data[0]) return data[0];
    }

    const currentLocal = getLocalData<Patient>('patients', DEFAULT_PATIENTS);
    const updated = [newPatient, ...currentLocal];
    saveLocalData('patients', updated);
    return newPatient;
  },

  // --- PRESCRIPTIONS ---
  async getPrescriptions(): Promise<Prescription[]> {
    if (supabase) {
      const { data, error } = await supabase.from('prescriptions').select('*').order('created_at', { ascending: false });
      if (!error && data) return data;
    }
    return getLocalData('prescriptions', DEFAULT_PRESCRIPTIONS);
  },

  async addPrescription(rx: Omit<Prescription, 'id' | 'created_at'>): Promise<Prescription> {
    const newRx: Prescription = {
      ...rx,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
    };

    if (supabase) {
      const { data, error } = await supabase.from('prescriptions').insert([newRx]).select();
      if (!error && data && data[0]) return data[0];
    }

    const currentLocal = getLocalData<Prescription>('prescriptions', DEFAULT_PRESCRIPTIONS);
    const updated = [newRx, ...currentLocal];
    saveLocalData('prescriptions', updated);
    return newRx;
  },

  async updatePrescriptionStatus(id: string, status: Prescription['status']): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase.from('prescriptions').update({ status }).eq('id', id);
      if (!error) return true;
    }

    const currentLocal = getLocalData<Prescription>('prescriptions', DEFAULT_PRESCRIPTIONS);
    const updated = currentLocal.map(rx => (rx.id === id ? { ...rx, status } : rx));
    saveLocalData('prescriptions', updated);
    return true;
  },

  // --- INVENTORY ---
  async getInventory(): Promise<InventoryItem[]> {
    if (supabase) {
      const { data, error } = await supabase.from('inventory').select('*').order('name', { ascending: true });
      if (!error && data) return data;
    }
    return getLocalData('inventory', DEFAULT_INVENTORY);
  },

  async addInventoryItem(item: Omit<InventoryItem, 'id'>): Promise<InventoryItem> {
    const newItem: InventoryItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
    };

    if (supabase) {
      const { data, error } = await supabase.from('inventory').insert([newItem]).select();
      if (!error && data && data[0]) return data[0];
    }

    const currentLocal = getLocalData<InventoryItem>('inventory', DEFAULT_INVENTORY);
    const updated = [...currentLocal, newItem];
    saveLocalData('inventory', updated);
    return newItem;
  },

  async updateInventoryStock(id: string, newStock: number): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase.from('inventory').update({ stock: newStock }).eq('id', id);
      if (!error) return true;
    }

    const currentLocal = getLocalData<InventoryItem>('inventory', DEFAULT_INVENTORY);
    const updated = currentLocal.map(item => (item.id === id ? { ...item, stock: newStock } : item));
    saveLocalData('inventory', updated);
    return true;
  },

  // --- SALES ---
  async getSales(): Promise<Sale[]> {
    if (supabase) {
      const { data, error } = await supabase.from('sales').select('*').order('created_at', { ascending: false });
      if (!error && data) return data;
    }
    return getLocalData('sales', DEFAULT_SALES);
  },

  async recordSale(sale: Omit<Sale, 'id' | 'created_at'>): Promise<Sale> {
    const newSale: Sale = {
      ...sale,
      id: 's' + Math.random().toString(36).substr(2, 5),
      created_at: new Date().toISOString(),
    };

    if (supabase) {
      const { data, error } = await supabase.from('sales').insert([newSale]).select();
      if (!error && data && data[0]) return data[0];
    }

    // Deduct inventory inside transaction locally
    const currentInventory = getLocalData<InventoryItem>('inventory', DEFAULT_INVENTORY);
    const updatedInventory = currentInventory.map(inv => {
      const soldItem = sale.items.find(item => item.medicine_name.toLowerCase() === inv.name.toLowerCase());
      if (soldItem) {
        return {
          ...inv,
          stock: Math.max(0, inv.stock - soldItem.quantity),
        };
      }
      return inv;
    });

    saveLocalData('inventory', updatedInventory);

    // Record sale
    const currentSales = getLocalData<Sale>('sales', DEFAULT_SALES);
    const updatedSales = [newSale, ...currentSales];
    saveLocalData('sales', updatedSales);

    return newSale;
  },

  // --- CONTACT MESSAGES ---
  async submitContactMessage(msg: Omit<ContactMessage, 'id' | 'created_at'>): Promise<ContactMessage> {
    const newMsg: ContactMessage = {
      ...msg,
      id: 'msg-' + Math.random().toString(36).substr(2, 5),
      created_at: new Date().toISOString(),
    };

    const currentLocal = getLocalData<ContactMessage>('contact_messages', []);
    saveLocalData('contact_messages', [newMsg, ...currentLocal]);
    return newMsg;
  },

  // --- RESET SERVICE FOR DEMO ---
  resetToDefaults(): void {
    localStorage.removeItem('barakat_pos_patients');
    localStorage.removeItem('barakat_pos_inventory');
    localStorage.removeItem('barakat_pos_prescriptions');
    localStorage.removeItem('barakat_pos_sales');
    localStorage.removeItem('barakat_pos_contact_messages');
  },
};
