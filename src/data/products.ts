import tilapia from '@/assets/tilapia.webp.asset.json';
import maquereau from '@/assets/maquereau.webp.asset.json';
import dorade from '@/assets/dorade.webp.asset.json';
import crevettes from '@/assets/crevettes.webp.asset.json';
import silure from '@/assets/silure.webp.asset.json';
import saumon from '@/assets/saumon.webp.asset.json';
export const categories = ['Poissons frais', 'Poissons congelés', 'Poissons fumés', 'Crustacés', 'Poissons entiers', 'Poissons découpés'];
export interface Product { id: string; name: string; category: string; price: number; oldPrice: number; stock: number; image: string; description: string; isNew: boolean }
export const productImages = [tilapia.url, maquereau.url, dorade.url, crevettes.url, silure.url, saumon.url];
export const initialProducts: Product[] = [
 {id:'tilapia',name:'Tilapia frais',category:'Poissons frais',price:2500,oldPrice:3000,stock:80,image:tilapia.url,description:'Un poisson à la chair tendre et savoureuse, idéal au four, à la braise ou en sauce. Sélectionné avec soin pour vos repas en famille.',isNew:false},
 {id:'maquereau',name:'Maquereau congelé',category:'Poissons congelés',price:1800,oldPrice:0,stock:120,image:maquereau.url,description:'Une chair généreuse et un goût authentique. Parfait pour vos grillades et vos recettes du quotidien.',isNew:false},
 {id:'dorade',name:'Dorade fraîche',category:'Poissons frais',price:3500,oldPrice:0,stock:45,image:dorade.url,description:'Une dorade entière à la chair fine, pour une cuisine simple et savoureuse.',isNew:true},
 {id:'crevettes',name:'Crevettes fraîches',category:'Crustacés',price:6000,oldPrice:7500,stock:25,image:crevettes.url,description:'De belles crevettes entières à cuisiner à la poêle, en sauce ou en brochettes.',isNew:false},
 {id:'silure',name:'Silure fumé',category:'Poissons fumés',price:4000,oldPrice:0,stock:35,image:silure.url,description:'Un fumage délicat et une saveur intense pour sublimer vos sauces traditionnelles.',isNew:false},
 {id:'saumon',name:'Filet de saumon',category:'Poissons découpés',price:8500,oldPrice:0,stock:18,image:saumon.url,description:'De beaux filets à la chair tendre et fondante, prêts à être cuisinés.',isNew:true},
 {id:'carpe',name:'Carpe entière',category:'Poissons entiers',price:2200,oldPrice:0,stock:60,image:tilapia.url,description:'Une carpe entière généreuse pour vos recettes et grillades.',isNew:true},
 {id:'dorade-congelee',name:'Dorade congelée',category:'Poissons congelés',price:2800,oldPrice:3200,stock:0,image:dorade.url,description:'Dorade entière congelée, à décongeler avant préparation.',isNew:false},
];
export const money = (n: number) => new Intl.NumberFormat('fr-FR').format(n) + ' FCFA';
export function filterProducts(products: Product[], query: string, category: string, available: boolean, sort: string) {
 return products.filter(p => p.name.toLocaleLowerCase('fr').includes(query.toLocaleLowerCase('fr')) && (!category || p.category === category) && (!available || p.stock > 0)).sort((a,b) => sort==='asc' ? a.price-b.price : sort==='desc' ? b.price-a.price : 0);
}
