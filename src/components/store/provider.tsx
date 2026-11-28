import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { defaultData, loadData, storageKey, type StoreData } from '@/data/storage';
import type { Customer } from '@/data/customers';
import { customerError } from '@/data/customers';
import { cartTotal } from '@/data/cart';
import type { Order } from '@/data/orders';
type Store = { data: StoreData; ready: boolean; update: (fn:(d:StoreData)=>StoreData)=>void; add:(id:string,quantity?:number)=>void; quantity:(id:string,n:number)=>void; checkout:(c:Customer,payment:string)=>Order|undefined; reset:()=>void };
const Context=createContext<Store|null>(null);
export function StoreProvider({children}:{children:ReactNode}) {
 const [data,setData]=useState(defaultData); const [ready,setReady]=useState(false);
 useEffect(()=>{setData(loadData());setReady(true);},[]);
 useEffect(()=>{if(ready) try{localStorage.setItem(storageKey,JSON.stringify(data));}catch{toast.error('Le stockage local est indisponible. Vos données ne seront pas conservées.');}},[data,ready]);
 const update=(fn:(d:StoreData)=>StoreData)=>setData(fn);
 const add=(id:string,n=1)=>{const p=data.products.find(p=>p.id===id);const existing=data.cart.find(i=>i.productId===id)?.quantity??0;if(!p||n<=0||existing+n>p.stock){toast.error('Quantité indisponible en stock.');return;}update(d=>({...d,cart:d.cart.some(i=>i.productId===id)?d.cart.map(i=>i.productId===id?{...i,quantity:i.quantity+n}:i):[...d.cart,{productId:id,quantity:n}]}));toast.success(`${p.name} ajouté au panier`);};
 const quantity=(id:string,n:number)=>{const p=data.products.find(p=>p.id===id);if(!p||!Number.isFinite(n)||n<0.5||n>p.stock){toast.error('Quantité non disponible (minimum 0,5 kg).');return;}update(d=>({...d,cart:d.cart.map(i=>i.productId===id?{...i,quantity:n}:i)}));};
 const checkout=(customer:Customer,payment:string)=>{const error=customerError(customer);if(error){toast.error(error);return;}if(!data.cart.length){toast.error('Votre panier est vide.');return;}if(data.cart.some(i=>{const p=data.products.find(p=>p.id===i.productId);return !p||i.quantity>p.stock;})){toast.error('Un produit n’est plus disponible en quantité suffisante.');return;}
 const items=data.cart.flatMap(i=>{const p=data.products.find(p=>p.id===i.productId);return p?[{productId:p.id,name:p.name,price:p.price,quantity:i.quantity,image:p.image}]:[];});
 const o:Order={id:`MFE-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,5).toUpperCase()}`,createdAt:new Date().toISOString(),customer,items,delivery:data.settings.delivery,total:cartTotal(data.cart,data.products,data.settings.delivery),payment,status:'Nouvelle commande'};
 update(d=>({...d,orders:[o,...d.orders],cart:[],customer,products:d.products.map(p=>({...p,stock:p.stock-(items.find(i=>i.productId===p.id)?.quantity??0)}))}));toast.success('Votre commande de démonstration est enregistrée.');return o;};
 return <Context.Provider value={{data,ready,update,add,quantity,checkout,reset:()=>{setData(defaultData());toast.success('Les données de démonstration ont été réinitialisées.');}}}>{children}</Context.Provider>;
}
export function useStore(){const c=useContext(Context);if(!c)throw new Error('Store provider missing');return c;}
