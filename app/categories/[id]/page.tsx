'use client';

import { use } from 'react';
import Link from 'next/link';
import { Star, ShoppingCart } from 'lucide-react';
import { EcommerceLayout } from '@/components/ecommerce-layout';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  inStock: boolean;
  discount: string;
}

const ProductCard = ({ product }: { product: Product }) => (
  <Link href={`/shop/${product.id}`}>
    <div className="group flex flex-col border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition cursor-pointer">
      {/* Product Image */}
      <div className="relative w-full aspect-square bg-gray-200 flex items-center justify-center overflow-hidden group-hover:bg-gray-300 transition">
        {product.discount && (
          <div className="absolute top-3 right-3 bg-gray-600 text-white text-xs px-2 py-1 rounded">
            {product.discount}
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="text-gray-700 font-medium">Out of Stock</span>
          </div>
        )}
        <div className="text-gray-400 text-center">
          <div className="text-5xl font-bold opacity-20">📦</div>
        </div>
        <button className="absolute bottom-3 right-3 p-2 bg-gray-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition">
          <ShoppingCart size={16} />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
        <p className="text-xs text-gray-500 mt-1">{product.category}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-yellow-400" />
            ))}
          </div>
          <span className="text-xs text-gray-500">(24)</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-sm font-bold text-gray-900">{product.price} DA</span>
          <span className="text-xs text-gray-400 line-through">{product.originalPrice} DA</span>
        </div>
      </div>
    </div>
  </Link>
);

export default function CategoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const categoryId = parseInt(id);

  const categories: Record<number, { name: string; description: string }> = {
    1: {
      name: 'Catégorie 1',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec mi nec ante fermentum feugiat quis ac elit, so efficiently laborum, tempore consequat amet.',
    },
    2: {
      name: 'Catégorie 2',
      description: 'Articles de mode et accessoires de haute qualité pour votre style personnel.',
    },
    3: {
      name: 'Catégorie 3',
      description: 'Équipement sportif et articles de fitness pour une vie saine.',
    },
    4: {
      name: 'Catégorie 4',
      description: 'Produits pour la maison et le jardin de qualité supérieure.',
    },
    5: {
      name: 'Catégorie 5',
      description: 'Jouets et jeux éducatifs pour tous les âges.',
    },
    6: {
      name: 'Catégorie 6',
      description: 'Livres et publications numériques pour tous les passionnés de lecture.',
    },
    7: {
      name: 'Catégorie 7',
      description: 'Produits de beauté et soins personnels premium.',
    },
    8: {
      name: 'Catégorie 8',
      description: 'Équipement de cuisine et ustensiles pour les chefs à domicile.',
    },
  };

  const products: Product[] = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1 + (categoryId || 1) * 100,
    name: 'Nom d\'article',
    category: '2988ba',
    price: 5500,
    originalPrice: 6500,
    inStock: i % 3 !== 0,
    discount: ['20%', '15%', '25%', '30%'][i % 4],
  }));

  const category = categories[categoryId] || categories[1];

  return (
    <EcommerceLayout>
      {/* Category Detail Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
          <p className="text-gray-600 text-sm">
            {category.description}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </EcommerceLayout>
  );
}
