'use client';

import { useState } from 'react';
import Link from 'next/link';
import { EcommerceLayout } from '@/components/ecommerce-layout';
import { Button } from '@/components/ui/button';
import { CreditCard, Banknote, Truck } from 'lucide-react';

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

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.email || !formData.telephone || !formData.address) {
      return 'Veuillez remplir les champs obligatoires';
    }
    return '';
  };

  const handleSubmit = async () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setLoading(true);

    try {
      // 👉 Simulate API call (replace with real backend)
      await new Promise((res) => setTimeout(res, 1500));

      // 👉 Redirect after success
      window.location.href = '/confirmation';
    } catch (err) {
      setError('Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const orderItems = [
    { id: 1, name: 'Lorem ipsum', category: 'Catégorie', price: 5000, quantity: 1 },
    { id: 2, name: 'Lorem ipsum', category: 'Catégorie', price: 5000, quantity: 1 },
  ];

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = 0;
  const tax = 0;
  const total = subtotal + shipping + tax;

  return (
    <EcommerceLayout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* FORM */}
            <div className="bg-white p-8 rounded-lg border">
              <h2 className="text-2xl font-bold mb-6">Informations de livraison</h2>

              <div className="space-y-4">
                <input name="email" placeholder="Email" onChange={handleInputChange} className="input" />
                <input name="telephone" placeholder="Téléphone" onChange={handleInputChange} className="input" />
                <input name="address" placeholder="Adresse" onChange={handleInputChange} className="input" />
              </div>

              {error && (
                <p className="text-red-500 text-sm mt-4">{error}</p>
              )}
            </div>

            {/* PAYMENT */}
            <div className="bg-white p-8 rounded-lg border">
              <h2 className="text-2xl font-bold mb-6">Mode de paiement</h2>

              <div className="space-y-4">
                
                {/* CARD */}
                <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <CreditCard className="ml-3" />
                  <span className="ml-2">Carte bancaire</span>
                </label>

                {/* BANK */}
                <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <Banknote className="ml-3" />
                  <span className="ml-2">Virement bancaire</span>
                </label>

                {/* COD */}
                <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <Truck className="ml-3" />
                  <span className="ml-2">Paiement à la livraison</span>
                </label>
              </div>

              {/* Conditional Card UI */}
              {paymentMethod === 'card' && (
                <div className="mt-4 space-y-3">
                  <input placeholder="Numéro de carte" className="input" />
                  <input placeholder="MM/YY" className="input" />
                  <input placeholder="CVC" className="input" />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="bg-gray-50 p-6 rounded-lg border sticky top-24">
              <h2 className="text-xl font-bold mb-6">Votre Commande</h2>

              <div className="space-y-4 mb-6">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.name}</span>
                    <span>{item.price} DA</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span>{subtotal} DA</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-[#10B77F]">{total} DA</span>
                </div>
              </div>

              {/* ✅ BUTTON WITH YOUR COLOR */}
              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-[#10B77F] hover:bg-[#0e9e6d] text-white"
              >
                {loading ? 'Traitement...' : 'Valider'}
              </Button>

              <Link href="/cart" className="block text-center mt-4 text-sm">
                Retour au panier
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* reusable input style */}
      <style jsx>{`
        .input {
          width: 100%;
          padding: 10px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
        }
      `}</style>
    </EcommerceLayout>
  );
}