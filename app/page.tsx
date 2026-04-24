import Link from 'next/link';
import { Star, Truck, Shield, RotateCw, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EcommerceLayout } from '@/components/ecommerce-layout';

export default function Home() {
  const ProductCard = ({ product }: { product: number }) => (
    <Link href={`/shop/${product}`}>
      <div className="group flex flex-col border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition cursor-pointer">
      {/* Product Image */}
      <div className="w-full aspect-square bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden group-hover:bg-gray-300 transition">
        <div className="text-gray-400 text-center">
          <div className="text-5xl font-bold opacity-20">📦</div>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3">
        <h3 className="font-medium text-sm line-clamp-2">
          Product #{product}
        </h3>
        <p className="text-xs text-gray-500 mt-1">Product Description</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="h-3 w-3 fill-yellow-400"
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">(24)</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-sm font-bold text-gray-900">
            ${(29.99 + product * 5).toFixed(2)}
          </span>
          <span className="text-xs text-gray-400 line-through">
            ${(39.99 + product * 5).toFixed(2)}
          </span>
        </div>

        {/* Add to Cart Button */}
        <Button size="sm" className="w-full mt-3 text-xs" variant="outline">
          Add
        </Button>
      </div>
      </div>
    </Link>
  );

  return (
    <EcommerceLayout>
      {/* Hero Section */}
      <section className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Lorem ipsum dolor sit amet
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec mi nec ante fermentum feugiat quis ac elit.
            </p>
            <div className="flex gap-4">
              <Link href="/shop">
                <Button className="bg-gray-900 text-white hover:bg-gray-800 px-8">
                  Shop now
                </Button>
              </Link>
              <Link href="/new-arrivals">
                <Button variant="outline" className="border-gray-400 text-gray-900 hover:bg-gray-200 px-8">
                  New Arrival
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Populaires Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Populaires</h2>
          <Link href="/populaires" className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition">
            View All
            <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((product) => (
            <ProductCard key={product} product={product} />
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <Truck className="h-8 w-8 text-gray-900 mb-3" />
            <h3 className="font-semibold text-sm mb-2">Fast Shipping</h3>
            <p className="text-xs text-gray-600">
              Free delivery on orders over $50
            </p>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <Shield className="h-8 w-8 text-gray-900 mb-3" />
            <h3 className="font-semibold text-sm mb-2">Secure Payment</h3>
            <p className="text-xs text-gray-600">
              Your data is encrypted and protected
            </p>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-lg">
            <RotateCw className="h-8 w-8 text-gray-900 mb-3" />
            <h3 className="font-semibold text-sm mb-2">Easy Returns</h3>
            <p className="text-xs text-gray-600">
              30-day return policy
            </p>
          </div>
        </div>
      </section>

      {/* New Arrival Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">New Arrival</h2>
          <Link href="/new-arrivals" className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition">
            View All
            <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[5, 6, 7, 8].map((product) => (
            <ProductCard key={product} product={product} />
          ))}
        </div>
      </section>

      {/* Category Browse Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Parcourir par categorie</h2>
          <Link href="/categories" className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition">
            View All
            <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {['Category 1', 'Category 2', 'Category 3', 'Category 4'].map((category, index) => (
            <div
              key={category}
              className="h-40 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300 transition"
            >
              <span className="text-gray-600 font-medium">{category}</span>
            </div>
          ))}
        </div>
      </section>
    </EcommerceLayout>
  );
}
