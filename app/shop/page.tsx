'use client';

import { Search, Star, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { EcommerceLayout } from '@/components/ecommerce-layout';
import { useState } from 'react';

export default function ShopPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const products = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    name: 'Nom d\'article',
    category: 'Catégory',
    price: 2500 + i * 100,
    originalPrice: 3500 + i * 100,
    rating: 5,
    reviewCount: 12,
    outOfStock: i % 3 === 0,
    discount: Math.floor(Math.random() * 30) + 10,
  }));

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const ShopProductCard = ({ product }: { product: typeof products[0] }) => (
    <Link href={`/shop/${product.id}`}>
      <div className="group flex flex-col border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition cursor-pointer">
      {/* Product Image Container */}
      <div className="relative w-full aspect-square bg-gray-200 flex items-center justify-center overflow-hidden group-hover:bg-gray-300 transition">
        {product.outOfStock ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm">
            <span className="text-gray-700 font-medium">Out of Stock</span>
          </div>
        ) : product.discount > 0 ? (
          <div className="absolute top-3 left-3 bg-gray-700 text-white text-xs font-bold px-2 py-1 rounded">
            {product.discount}%
          </div>
        ) : null}
        <div className="text-gray-400 text-center">
          <div className="text-5xl font-bold opacity-20">📦</div>
        </div>
        {/* Cart Icon */}
        <button className="absolute bottom-3 right-3 w-10 h-10 bg-gray-600 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition opacity-0 group-hover:opacity-100">
          🛒
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col gap-2">
        <p className="text-xs text-gray-500">{product.category}</p>
        <h3 className="font-medium text-sm">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex text-yellow-400">
            {[...Array(product.rating)].map((_, i) => (
              <Star
                key={i}
                className="h-3 w-3 fill-yellow-400"
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-bold text-gray-900">
            ${(product.price / 100).toFixed(2)}
          </span>
          <span className="text-xs text-gray-400 line-through">
            ${(product.originalPrice / 100).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
    </Link>
  );

  return (
    <EcommerceLayout>
      {/* Shop Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Shop All Products</h1>

        {/* Search and Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8">
          {/* Search Bar */}
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search Products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-300"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full sm:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-40 px-4 py-2 border border-gray-200 rounded-lg text-sm appearance-none bg-white cursor-pointer focus:outline-none focus:border-gray-300"
            >
              <option value="newest">Newest Drops</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="popular">Most Popular</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 pointer-events-none" />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ShopProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500">No products found matching your search.</p>
          </div>
        )}
      </section>
    </EcommerceLayout>
  );
}
