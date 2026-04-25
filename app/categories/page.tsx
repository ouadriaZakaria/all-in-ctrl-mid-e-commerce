'use client';

import Link from 'next/link';
import { EcommerceLayout } from '@/components/ecommerce-layout';

export default function CategoriesPage() {
  const categories = [
    { id: 1, name: 'Catégorie 1', description: 'Découvrez notre collection premium de produits électroniques' },
    { id: 2, name: 'Catégorie 2', description: 'Articles de mode et accessoires de haute qualité' },
    { id: 3, name: 'Catégorie 3', description: 'Équipement sportif et articles de fitness' },
    { id: 4, name: 'Catégorie 4', description: 'Produits pour la maison et le jardin' },
    { id: 5, name: 'Catégorie 5', description: 'Jouets et jeux éducatifs pour tous les âges' },
    { id: 6, name: 'Catégorie 6', description: 'Livres et publications numériques' },
    { id: 7, name: 'Catégorie 7', description: 'Produits de beauté et soins personnels' },
    { id: 8, name: 'Catégorie 8', description: 'Équipement de cuisine et ustensiles' },
  ];

  return (
    <EcommerceLayout>
      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Parcourir par catégorie</h1>
          <p className="text-gray-600 text-sm">
            Explorez nos différentes catégories de produits et trouvez exactement ce que vous cherchez.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <div className="group flex flex-col border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:shadow-md transition cursor-pointer h-full bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600 flex-grow">{category.description}</p>
                <div className="mt-4 text-sm text-gray-700 group-hover:text-gray-900 transition font-medium">
                  Voir les produits →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </EcommerceLayout>
  );
}
