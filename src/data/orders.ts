import type { Customer } from './customers';
export const statuses = ['Nouvelle commande','Confirmée','En préparation','En livraison','Livrée','Annulée'];
export interface OrderLine { productId: string; name: string; price: number; quantity: number; image: string }
export interface Order { id: string; createdAt: string; customer: Customer; items: OrderLine[]; delivery: number; total: number; payment: string; status: string }
export function whatsappMessage(o: Order) { return `Bonjour MFE Agro ! Ma commande ${o.id}\n${o.items.map(i=>`${i.name} : ${i.quantity} kg`).join('\n')}\nTotal : ${o.total} FCFA\nLivraison : ${o.customer.commune}, ${o.customer.quartier}, ${o.customer.address}\nNom : ${o.customer.name}\nTéléphone : ${o.customer.phone}\nPaiement : ${o.payment}${o.customer.instructions ? '\nInstructions : '+o.customer.instructions : ''}`; }
