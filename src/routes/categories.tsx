import { createFileRoute } from '@tanstack/react-router';
import { CategoryGrid } from '@/components/store/products';
import { pageHead } from '@/components/store/meta';
export const Route=createFileRoute('/categories')({head:()=>pageHead('Nos catégories','Explorez les six familles de poissons et crustacés MFE Agro.'),component:Categories});
function Categories(){return <div className="container-store page-content"><h1 className="page-title">À chaque envie, son poisson</h1><p className="page-subtitle mb-8">Frais, fumés, entiers ou découpés : découvrez toute notre sélection.</p><CategoryGrid/></div>;}
