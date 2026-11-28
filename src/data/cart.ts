import type { Product } from './products';
export interface CartItem { productId: string; quantity: number }
export function cartSubtotal(cart: CartItem[], products: Product[]) { return cart.reduce((sum,item) => sum + (products.find(p=>p.id===item.productId)?.price ?? 0)*item.quantity,0); }
export function cartTotal(cart: CartItem[], products: Product[], delivery: number) { return cartSubtotal(cart,products)+(cart.length ? delivery : 0); }
