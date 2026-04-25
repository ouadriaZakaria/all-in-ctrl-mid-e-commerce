'use client';

import Link from 'next/link';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EcommerceLayout } from '@/components/ecommerce-layout';

export default function NewArrivalsPage() {
  const products = [
    { id: 9, name: 'Nom d\'article', category: '2988ba', price: 5500, originalPrice: 6500, inStock: true, discount: '20%' },
    { id: 10, name: 'Nom d\'article', category: '2988ba', price: 5500, originalPrice: 6500, inStock: false, discount: '15%' },
    { id: 11, name: 'Nom d\'article', category: '2988ba', price: 5500, originalPrice: 6500, inStock: true, discount: '20%' },
    { id: 12, name: 'Nom d\'article', category: '2988ba', price: 5500, originalPrice: 6500, inStock: true, discount: '25%' },
    { id: 13, name: 'Nom d\'article', category: '2988ba', price: 5500, originalPrice: 6500, inStock: true, discount: '20%' },
    { id: 14, name: 'Nom d\'article', category: '2988ba', price: 5500, originalPrice: 6500, inStock: false, discount: '15%' },
    { id: 15, name: 'Nom d\'article', category: '2988ba', price: 5500, originalPrice: 6500, inStock: true, discount: '20%' },
    { id: 16, name: 'Nom d\'article', category: '2988ba', price: 5500, originalPrice: 6500, inStock: true, discount: '30%' },
  ];

  const ProductCard = ({ product }: { product: typeof products[0] }) => (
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

  return (
    <EcommerceLayout>
      {/* New Arrivals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">New Arrival</h1>
          <p className="text-gray-600 text-sm">Découvrez nos nouveaux produits arrivals en stock</p>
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