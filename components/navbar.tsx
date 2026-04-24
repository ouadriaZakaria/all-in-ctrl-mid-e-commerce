'use client';

import Link from 'next/link';
import { Search, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50">
      {/* Promotional Banner */}
      <div className="bg-gray-900 text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <span className="text-gray-400">✦</span>
          <p className="text-gray-300 text-center truncate">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec mi nec ante fermentum feugiat quis ac elit.
          </p>
          <span className="text-gray-400">✦</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-16 relative">
            {/* Logo - Left */}
            <Link href="/" className="text-lg font-bold text-gray-900 absolute left-0">
              Lorem ipsum
            </Link>

            {/* Center Navigation */}
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium text-sm">
                Home
              </Link>
              <Link href="/shop" className="text-gray-700 hover:text-gray-900 font-medium text-sm">
                Shop
              </Link>
              <Link href="/support" className="text-gray-700 hover:text-gray-900 font-medium text-sm">
                Support
              </Link>
            </div>

            {/* Right Side - Icons & CTA */}
            <div className="flex items-center space-x-4 absolute right-0">
              <button className="p-2 text-gray-700 hover:text-gray-900 transition-colors">
                <Search size={20} />
              </button>
              <Link href="/cart" className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors">
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  2
                </span>
              </Link>
              <Button variant="outline" size="sm" className="text-sm">
                Sign up
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
