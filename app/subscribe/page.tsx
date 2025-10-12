'use client';

import { useEffect, useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useRouter } from 'next/navigation';

export default function SubscribePage() {
  const [paymentAddress, setPaymentAddress] = useState('');
  const [status, setStatus] = useState('Chargement...');
  const [checking, setChecking] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const supabase = createClientComponentClient();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
      } else {
        setUser(session.user);
        // Récupérer l'adresse de paiement depuis les variables d'environnement
        const address = process.env.NEXT_PUBLIC_WALLET_ADDRESS || 'ADRESSE_NON_CONFIGUREE';
        setPaymentAddress(address);
        setStatus('Prêt à recevoir le paiement');
      }
    };
    checkUser();
  }, [supabase, router]);

  const checkPayment = async () => {
    setChecking(true);
    try {
      const res = await fetch('/api/verify-payment');
      const data = await res.json();
      
      if (data.status === 'confirmed') {
        setStatus('✅ Paiement confirmé ! Redirection...');
        setTimeout(() => router.push('/'), 2000);
      } else if (data.status === 'pending') {
        setStatus('⏳ Paiement en attente de confirmation...');
      } else {
        setStatus('❌ Aucun paiement détecté. Veuillez réessayer.');
      }
    } catch (error) {
      setStatus('❌ Erreur lors de la vérification du paiement.');
    } finally {
      setChecking(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black p-4">
      <div className="max-w-2xl mx-auto pt-12">
        <button
          onClick={() => router.push('/')}
          className="mb-6 text-gray-400 hover:text-gray-200 transition-colors flex items-center gap-2"
        >
          ← Retour au chat
        </button>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2">
              Abonnement Premium
            </h1>
            <p className="text-gray-400">Débloquez 5 requêtes supplémentaires</p>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 mb-6">
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-white mb-2">$9</div>
              <p className="text-gray-400">Paiement unique en crypto</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-green-400">✓</span>
                <span>5 requêtes IA supplémentaires</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-green-400">✓</span>
                <span>Accès immédiat après confirmation</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-green-400">✓</span>
                <span>Paiement sécurisé sur la blockchain</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-700/50 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-lg mb-3 text-white">Instructions de paiement</h3>
            
            <ol className="space-y-3 text-gray-300 text-sm">
              <li className="flex gap-2">
                <span className="font-bold text-purple-400">1.</span>
                <span>Envoyez exactement <strong className="text-white">9 USDT</strong> (ERC-20) à l'adresse ci-dessous</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-purple-400">2.</span>
                <span>Utilisez le réseau <strong className="text-white">Ethereum</strong> (pas BSC, pas Polygon)</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-purple-400">3.</span>
                <span>Cliquez sur "Vérifier le paiement" après l'envoi</span>
              </li>
            </ol>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Adresse de paiement (Ethereum)
            </label>
            <div className="bg-gray-950 border border-gray-700 rounded-lg p-4 flex items-center justify-between gap-3">
              <code className="text-sm text-purple-400 break-all flex-1">
                {paymentAddress}
              </code>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(paymentAddress);
                  alert('Adresse copiée !');
                }}
                className="px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded text-sm transition-colors whitespace-nowrap"
              >
                Copier
              </button>
            </div>
          </div>

          <div className="text-center mb-6">
            <p className="text-sm text-gray-400 mb-1">{status}</p>
          </div>

          <button
            onClick={checkPayment}
            disabled={checking}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {checking ? 'Vérification en cours...' : 'Vérifier le paiement'}
          </button>

          <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-700/50 rounded-lg">
            <p className="text-xs text-yellow-200">
              ⚠️ <strong>Important :</strong> Assurez-vous d'envoyer le montant exact en USDT sur le réseau Ethereum. 
              Les paiements sur d'autres réseaux ou avec d'autres montants ne seront pas crédités automatiquement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

