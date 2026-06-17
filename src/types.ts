/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Patient {
  id: string;
  name: string;
  phone: string;
  allergies?: string;
  created_at: string;
}

export interface Prescription {
  id: string;
  patient_id: string;
  medicine: string;
  dosage: string;
  refills: number;
  status: 'Pending' | 'Dispensed' | 'Cancelled';
  created_at: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  expiry_date: string;
  reorder_level: number;
  price: number; // in PKR
}

export interface Sale {
  id: string;
  patient_id?: string;
  patient_name?: string;
  items: {
    medicine_name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  message: string;
  created_at: string;
}

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'ur';
