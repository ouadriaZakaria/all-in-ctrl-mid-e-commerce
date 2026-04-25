'use client';

import { useState } from 'react';
import Link from 'next/link';
import { EcommerceLayout } from '@/components/ecommerce-layout';
import { Button } from '@/components/ui/button';
import { CreditCard, Banknote } from 'lucide-react';

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    email: '',
    telephone: '',
    numero: '',
    address: '',
    ville: '',
    region: '',
    codePostal: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const orderItems = [
    { id: 1, name: 'Lorem ipsum', category: 'Catégorie', price: 5000, quantity: 1 },
    { id: 2, name: 'Lorem ipsum', category: 'Catégorie', price: 5000, quantity: 1 },
    { id: 3, name: 'Lorem ipsum', category: 'Catégorie', price: 5000, quantity: 1 },
    { id: 4, name: 'Lorem ipsum', category: 'Catégorie', price: 5000, quantity: 1 },
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 0;
  const tax = Math.round(subtotal * 0.15);
  const total = subtotal + shipping + tax;

  return (
    <EcommerceLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Shipping Information */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations de livraison</h2>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Entrez votre e-mail"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    placeholder="Entrez votre téléphone"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Numéro</label>
                  <input
                    type="text"
                    name="numero"
                    value={formData.numero}
                    onChange={handleInputChange}
                    placeholder="Entrez votre numéro"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Adresse complète</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Entrez votre adresse"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
                    <input
                      type="text"
                      name="ville"
                      value={formData.ville}
                      onChange={handleInputChange}
                      placeholder="Entrez votre ville"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Région</label>
                    <input
                      type="text"
                      name="region"
                      value={formData.region}
                      onChange={handleInputChange}
                      placeholder="Entrez votre région"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Code Postal</label>
                  <input
                    type="text"
                    name="codePostal"
                    value={formData.codePostal}
                    onChange={handleInputChange}
                    placeholder="Entrez votre code postal"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900"
                  />
                </div>
              </form>
            </div>

            {/* Payment Method Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-8 mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Mode de paiement</h2>
              
              <div className="space-y-4">
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-gray-900"
                  />
                  <CreditCard size={20} className="text-gray-600 ml-3" />
                  <span className="text-gray-900 font-medium ml-2">Paiement par carte</span>
                </label>

                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-gray-900"
                  />
                  <Banknote size={20} className="text-gray-600 ml-3" />
                  <span className="text-gray-900 font-medium ml-2">Virement bancaire</span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Votre Commande</h2>

              {/* Order Items */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.category}</p>
                      <p className="text-xs text-gray-600 mt-1">x {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-900">{item.price.toLocaleString()} DA</p>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-medium text-gray-900">{subtotal.toLocaleString()} DA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Livraison</span>
                  <span className="font-medium text-gray-900">{shipping.toLocaleString()} DA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Taxe</span>
                  <span className="font-medium text-gray-900">{tax.toLocaleString()} DA</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900">Total à Payer</span>
                  <span className="font-bold text-lg text-teal-500">{total.toLocaleString()} DA</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link href="/confirmation">
                <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-3">
                  Valider
                </Button>
              </Link>

              {/* Back to Cart Link */}
              <Link href="/cart" className="block text-center text-sm text-gray-600 hover:text-gray-900 mt-4">
                Retour au panier
              </Link>
            </div>
          </div>
        </div>
      </div>
    </EcommerceLayout>
  );
}
