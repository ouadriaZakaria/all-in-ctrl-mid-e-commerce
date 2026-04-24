'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EcommerceLayout } from '@/components/ecommerce-layout';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const id = params.id;
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock product data - in a real app, you'd fetch this based on id
  const product = {
    id: parseInt(id),
    name: 'Smart Watch Series',
    category: 'Categorie',
    price: 120000,
    originalPrice: 150000,
    rating: 5,
    reviewCount: 24,
    inStock: true,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    features: [
      'Lorem ipsum dolor sit',
      'Lorem ipsum dolor sit',
      'Lorem ipsum dolor',
    ],
  };

  const handleQuantityChange = (type: 'increase' | 'decrease') => {
    if (type === 'increase') {
      setQuantity(q => q + 1);
    } else if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  return (
    <EcommerceLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/shop" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition">
          <ArrowLeft size={20} />
          <span className="text-sm">Back to products</span>
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Side - Product Image */}
          <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="w-full aspect-square bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
              <div className="text-gray-400 text-center">
                <div className="text-6xl font-bold opacity-20">📦</div>
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300 transition"
                >
                  <div className="text-gray-400 text-2xl opacity-20">📦</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Product Info */}
          <div className="flex flex-col gap-6">
            {/* Category */}
            <div>
              <span className="inline-block text-xs font-medium bg-gray-100 text-gray-700 px-3 py-1 rounded">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-red-500">
                  {product.price.toLocaleString()} DA
                </span>
                <span className="text-lg text-gray-400 line-through">
                  {product.originalPrice.toLocaleString()} DA
                </span>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(product.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">({product.reviewCount} reviews)</span>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-700 text-sm mb-4">{product.description}</p>
              <ul className="space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-gray-400">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Quantité</span>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => handleQuantityChange('decrease')}
                  className="px-3 py-2 text-gray-600 hover:text-gray-900 transition"
                >
                  −
                </button>
                <span className="px-4 py-2 text-sm font-medium border-l border-r border-gray-200">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange('increase')}
                  className="px-3 py-2 text-gray-600 hover:text-gray-900 transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button className="flex-1 bg-gray-900 text-white hover:bg-gray-800 flex items-center justify-center gap-2">
                🛒 Add to cart
              </Button>
              <Button variant="outline" className="flex-1 border-gray-300 text-gray-900 hover:bg-gray-100">
                Buy Now
              </Button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-100 transition"
              >
                <Heart
                  size={20}
                  className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                />
              </button>
            </div>

            {/* Stock Status */}
            <div className="text-sm text-gray-600 pt-4 border-t border-gray-200">
              {product.inStock ? (
                <span>✓ In stock and ready to ship</span>
              ) : (
                <span className="text-red-500">Out of stock</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </EcommerceLayout>
  );
}
