export interface Customer { name: string; phone: string; commune: string; quartier: string; address: string; instructions: string }
export const emptyCustomer: Customer = {name:'',phone:'',commune:'',quartier:'',address:'',instructions:''};
export function customerError(c: Customer): string | undefined {
 if (!c.name.trim() || !c.commune.trim() || !c.quartier.trim() || !c.address.trim()) return 'Veuillez compléter tous les champs obligatoires.';
 if (!/^\+?[\d\s-]{8,16}$/.test(c.phone.trim())) return 'Veuillez saisir un numéro de téléphone valide.';
 return undefined;
}
