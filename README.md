# Dark GPT - Chatbot IA avec Abonnement Crypto

Un chatbot moderne alimenté par l'API Venice AI avec un système d'abonnement basé sur les paiements en cryptomonnaie (USDT).

## 🚀 Fonctionnalités

- ✨ Interface de chat élégante et moderne (thème sombre)
- 🤖 Intégration avec l'API Venice AI (Llama 3.3 70B)
- 🔐 Authentification utilisateur avec Supabase
- 💳 Système de crédits : 3 crédits gratuits à l'inscription
- 💰 Abonnement à 9$ payable en USDT (ERC-20)
- 🔍 Vérification automatique des paiements via Etherscan API
- 📊 Gestion persistante des crédits et abonnements

## 📋 Prérequis

Avant de déployer, vous aurez besoin de :

1. **Compte Supabase** (gratuit) - [supabase.com](https://supabase.com)
2. **Clé API Venice** - [venice.ai](https://venice.ai)
3. **Clé API Etherscan** (gratuite) - [etherscan.io/apis](https://etherscan.io/apis)
4. **Adresse de portefeuille Ethereum** pour recevoir les paiements USDT
5. **Compte Vercel** (gratuit) pour le déploiement - [vercel.com](https://vercel.com)

## 🛠️ Configuration

### 1. Configuration de Supabase

1. Créez un nouveau projet sur [Supabase](https://supabase.com)
2. Allez dans l'éditeur SQL et exécutez le script suivant :

\`\`\`sql
-- Créer la table pour les profils utilisateurs
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  updated_at TIMESTAMPTZ,
  subscription_status TEXT DEFAULT 'free',
  credits_left INT DEFAULT 3
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Fonction pour créer automatiquement un profil
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (new.id);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger pour les nouveaux utilisateurs
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Politiques de sécurité
CREATE POLICY "Users can view their own profile."
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile."
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);
\`\`\`

3. Récupérez vos clés API dans Settings > API

### 2. Variables d'Environnement

Créez un fichier `.env.local` (ou configurez-les dans Vercel) :

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_supabase
SUPABASE_SERVICE_ROLE_KEY=votre_cle_service_role

# Venice AI
VENICE_API_KEY=votre_cle_api_venice

# Etherscan
ETHERSCAN_API_KEY=votre_cle_api_etherscan

# Wallet Ethereum
NEXT_PUBLIC_WALLET_ADDRESS=votre_adresse_eth_pour_recevoir_usdt

# Base URL
NEXT_PUBLIC_BASE_URL=https://votre-domaine.vercel.app
\`\`\`

## 🚀 Déploiement sur Vercel

### Option 1 : Via GitHub (Recommandé)

1. Poussez votre code sur GitHub
2. Allez sur [vercel.com](https://vercel.com)
3. Cliquez sur "New Project"
4. Importez votre dépôt GitHub
5. Ajoutez toutes les variables d'environnement
6. Cliquez sur "Deploy"

### Option 2 : Via Vercel CLI

\`\`\`bash
npm install -g vercel
vercel
\`\`\`

## 💻 Développement Local

\`\`\`bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
\`\`\`

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📝 Comment ça marche

### Système de Crédits

- Chaque nouvel utilisateur reçoit **3 crédits gratuits**
- Chaque requête au chatbot consomme **1 crédit**
- Quand les crédits sont épuisés, l'utilisateur doit s'abonner

### Abonnement

- Prix : **9 USD** (payable en USDT)
- Paiement : Réseau **Ethereum** (ERC-20)
- Crédits obtenus : **5 requêtes supplémentaires**
- Vérification : Automatique via l'API Etherscan

### Flux de Paiement

1. L'utilisateur clique sur "S'abonner"
2. Il envoie 9 USDT à l'adresse affichée
3. Il clique sur "Vérifier le paiement"
4. Le système vérifie via Etherscan
5. Si confirmé, 5 crédits sont ajoutés automatiquement

## 🔧 Technologies Utilisées

- **Next.js 15** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling
- **Supabase** - Base de données et authentification
- **Venice AI** - API de chatbot IA
- **Etherscan API** - Vérification des transactions blockchain
- **Vercel** - Hébergement et déploiement

## 📄 Licence

MIT

## 🤝 Support

Pour toute question ou problème, ouvrez une issue sur GitHub.

