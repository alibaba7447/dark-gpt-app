import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// Adresse du contrat USDT sur Ethereum Mainnet
const USDT_CONTRACT_ADDRESS = '0xdAC17F958D2ee523a2206206994597C13D831ec7';
// Montant attendu : 9 USDT (USDT a 6 décimales)
const EXPECTED_AMOUNT = 9 * 1000000; // 9000000

export async function GET() {
  try {
    const supabase = createRouteHandlerClient({ cookies });

    // 1. Vérifier si l'utilisateur est connecté
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    // 2. Récupérer les variables d'environnement
    const etherscanApiKey = process.env.ETHERSCAN_API_KEY;
    const walletAddress = process.env.NEXT_PUBLIC_WALLET_ADDRESS;

    if (!etherscanApiKey || !walletAddress) {
      return NextResponse.json({ 
        error: 'Configuration manquante. Veuillez configurer ETHERSCAN_API_KEY et WALLET_ADDRESS.' 
      }, { status: 500 });
    }

    // 3. Récupérer le profil de l'utilisateur pour vérifier s'il n'a pas déjà payé récemment
    const { data: profile } = await supabase
      .from('profiles')
      .select('subscription_status, updated_at')
      .eq('id', session.user.id)
      .single();

    if (profile?.subscription_status === 'active') {
      return NextResponse.json({ 
        status: 'already_active',
        message: 'Votre abonnement est déjà actif.' 
      });
    }

    // 4. Appeler l'API Etherscan pour récupérer les transactions USDT
    const etherscanUrl = `https://api.etherscan.io/api?module=account&action=tokentx&contractaddress=${USDT_CONTRACT_ADDRESS}&address=${walletAddress}&page=1&offset=100&sort=desc&apikey=${etherscanApiKey}`;

    try {
      const response = await fetch(etherscanUrl);
      const data = await response.json();

      if (data.status !== '1' || !data.result) {
        console.error('Etherscan API Error:', data);
        return NextResponse.json({ 
          status: 'error',
          message: 'Erreur lors de la vérification des transactions.' 
        }, { status: 500 });
      }

      // 5. Chercher une transaction récente correspondant au montant attendu
      const recentTransactions = data.result.filter((tx: any) => {
        const amount = parseInt(tx.value);
        const isCorrectAmount = amount >= EXPECTED_AMOUNT * 0.99 && amount <= EXPECTED_AMOUNT * 1.01; // Tolérance de 1%
        const isToOurWallet = tx.to.toLowerCase() === walletAddress.toLowerCase();
        const isRecent = (Date.now() / 1000) - parseInt(tx.timeStamp) < 3600; // Moins d'1 heure
        
        return isCorrectAmount && isToOurWallet && isRecent;
      });

      if (recentTransactions.length > 0) {
        // 6. Paiement trouvé ! Mettre à jour le profil de l'utilisateur
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ 
            subscription_status: 'active',
            credits_left: 5, // Donner 5 crédits supplémentaires
            updated_at: new Date().toISOString()
          })
          .eq('id', session.user.id);

        if (updateError) {
          console.error('Error updating profile:', updateError);
          return NextResponse.json({ 
            status: 'error',
            message: 'Erreur lors de la mise à jour du profil.' 
          }, { status: 500 });
        }

        return NextResponse.json({ 
          status: 'confirmed',
          message: 'Paiement confirmé ! Votre abonnement est maintenant actif.',
          transaction: recentTransactions[0].hash
        });
      } else {
        return NextResponse.json({ 
          status: 'not_found',
          message: 'Aucun paiement récent détecté. Veuillez attendre quelques minutes après l\'envoi.' 
        });
      }

    } catch (apiError) {
      console.error('Etherscan API call failed:', apiError);
      return NextResponse.json({ 
        status: 'error',
        message: 'Erreur lors de la communication avec Etherscan.' 
      }, { status: 500 });
    }

  } catch (error) {
    console.error('Verify Payment Error:', error);
    return NextResponse.json({ 
      status: 'error',
      message: 'Une erreur interne est survenue.' 
    }, { status: 500 });
  }
}

