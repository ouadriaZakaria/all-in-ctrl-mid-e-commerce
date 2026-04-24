'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-base text-gray-900">Lorem ipsum</h3>
            <p className="text-sm text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec mi nec ante fermentum feugiat quis ac elit.
            </p>
          </div>

          {/* Shop Column */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-base text-gray-900">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition">
                  Nos Produits
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition">
                  Panier
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-base text-gray-900">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition">
                  Sidi Bel Abbes
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition">
                  Support@Lorem.com
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition">
                  +213 555 00 00 00
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-base text-gray-900">Contact</h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter Email"
                className="flex-1 px-3 py-2 border border-gray-200 rounded text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900"
              />
              <Button
                className="bg-gray-900 text-white hover:bg-gray-800 px-4 py-2 h-auto"
                size="sm"
              >
                Subscribe
              </Button>
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              <Link
                href="#"
                className="text-gray-600 hover:text-gray-900 transition"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-600 hover:text-gray-900 transition"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-600 hover:text-gray-900 transition"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-600 hover:text-gray-900 transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 py-6">
          <p className="text-xs text-center text-gray-500">
            © 2026 Lorem ipsum. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
