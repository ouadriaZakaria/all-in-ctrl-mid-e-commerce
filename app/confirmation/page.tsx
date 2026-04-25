'use client';

import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EcommerceLayout } from '@/components/ecommerce-layout';

export default function ConfirmationPage() {
  return (
    <EcommerceLayout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-full max-w-md px-4">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Confirmation Message */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Commande Confirmé !
            </h1>
            <p className="text-gray-600 text-base leading-relaxed">
              Votre commande a été confirmée avec succès. Vous recevrez un email de confirmation dans les prochaines minutes.
            </p>
          </div>

          {/* Order Details */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Numéro de commande</span>
                <span className="font-semibold text-gray-900">#123456789</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Date</span>
                <span className="font-semibold text-gray-900">{new Date().toLocaleDateString('fr-FR')}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <span className="text-gray-600">Montant total</span>
                <span className="font-bold text-green-600 text-lg">16 500 DA</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Link href="/">
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-base">
                Continuer vos achats
              </Button>
            </Link>
            <Link href="/cart">
              <Button variant="outline" className="w-full py-6 text-base">
                Voir votre commande
              </Button>
            </Link>
          </div>

          {/* Additional Info */}
          <p className="text-center text-sm text-gray-500 mt-8">
            Un email de confirmation a été envoyé à votre adresse email.
          </p>
        </div>
      </div>
    </EcommerceLayout>
  );
}