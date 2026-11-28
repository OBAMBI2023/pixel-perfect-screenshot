import { initialProducts, type Product } from './products';
import type { CartItem } from './cart';
import type { Order } from './orders';
import { emptyCustomer, type Customer } from './customers';
export interface Settings { delivery: number; adminUser: string; adminPassword: string; whatsapp: string }
export interface StoreData { products: Product[]; cart: CartItem[]; orders: Order[]; customer: Customer; settings: Settings }
export const storageKey = 'mfe-agro-demo-v1';
export function defaultData(): StoreData { return {products:initialProducts.map(p=>({...p})),cart:[],orders:[],customer:{...emptyCustomer},settings:{delivery:1500,adminUser:'admin',adminPassword:'mfe2026',whatsapp:''}}; }
export function loadData(): StoreData {
 try { const raw=localStorage.getItem(storageKey); if(raw) { const d=JSON.parse(raw) as StoreData; if(Array.isArray(d.products)&&Array.isArray(d.orders)&&Array.isArray(d.cart)&&d.settings&&d.customer) return d; } } catch { /* corrupted storage: restore safe defaults */ }
 return defaultData();
}
