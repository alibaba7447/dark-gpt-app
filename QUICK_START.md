# ⚡ Quick Start - Dark GPT

## 🎯 Résumé du Projet

**Dark GPT** est un chatbot IA moderne avec un système d'abonnement en cryptomonnaie. Voici ce qui a été créé pour vous :

### ✨ Fonctionnalités Implémentées

- 🎨 **Interface moderne** avec thème sombre (dégradés purple/pink)
- 🤖 **Chatbot IA** alimenté par Venice AI (Llama 3.3 70B)
- 🔐 **Authentification** complète avec Supabase
- 💳 **Système de crédits** : 3 gratuits à l'inscription
- 💰 **Paiement crypto** : 9$ en USDT (ERC-20) pour 5 requêtes supplémentaires
- 🔍 **Vérification automatique** des paiements via Etherscan
- 📊 **Gestion persistante** des crédits en base de données

---

## 📦 Ce qui a été créé

### Dépôt GitHub
- **URL** : https://github.com/alibaba7447/dark-gpt-app
- **Statut** : ✅ Code poussé et prêt à déployer

### Structure du Projet

```
dark-gpt-app/
├── app/
│   ├── page.tsx                    # Page principale avec le chat
│   ├── login/page.tsx              # Page de connexion/inscription
│   ├── subscribe/page.tsx          # Page d'abonnement
│   └── api/
│       ├── chat/route.ts           # API pour le chatbot Venice
│       └── verify-payment/route.ts # API pour vérifier les paiements
├── lib/
│   └── supabaseClient.ts           # Configuration Supabase
├── middleware.ts                   # Middleware d'authentification
├── supabase-setup.sql              # Script SQL pour la base de données
├── DEPLOYMENT_GUIDE.md             # Guide de déploiement complet
├── README.md                       # Documentation du projet
└── .env.example                    # Template des variables d'environnement
```

---

## 🚀 Déploiement en 3 Étapes

### Étape 1 : Configurer Supabase (5 minutes)

1. Créez un compte sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Allez dans **SQL Editor** et exécutez le fichier `supabase-setup.sql`
4. Récupérez vos clés dans **Settings > API** :
   - Project URL
   - anon public key
   - service_role key

### Étape 2 : Obtenir les Clés API (5 minutes)

Vous aurez besoin de :

1. **Clé API Venice** : [venice.ai](https://venice.ai) → Settings → API Keys
2. **Clé API Etherscan** : [etherscan.io/apis](https://etherscan.io/apis) → My API Keys
3. **Adresse Ethereum** : Votre adresse de portefeuille pour recevoir les USDT

### Étape 3 : Déployer sur Vercel (10 minutes)

1. Allez sur [vercel.com](https://vercel.com)
2. Connectez-vous avec GitHub
3. Importez le projet `dark-gpt-app`
4. Ajoutez les variables d'environnement (voir ci-dessous)
5. Cliquez sur "Deploy"

---

## 🔑 Variables d'Environnement à Configurer

Copiez ces variables dans Vercel lors du déploiement :

```env
# Supabase (récupérées à l'étape 1)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Venice AI (récupérée à l'étape 2)
VENICE_API_KEY=vsk_...

# Etherscan (récupérée à l'étape 2)
ETHERSCAN_API_KEY=XXXXXXXXXXXXXXXXXXXXXXXXX

# Votre portefeuille Ethereum (de l'étape 2)
NEXT_PUBLIC_WALLET_ADDRESS=0x...

# URL de base (à remplir après le premier déploiement)
NEXT_PUBLIC_BASE_URL=https://votre-app.vercel.app
```

---

## 📝 Où Trouver Vos Clés API

### 1. Clés Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Ouvrez votre projet
3. **Settings** (icône engrenage) → **API**
4. Copiez :
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** → `SUPABASE_SERVICE_ROLE_KEY` ⚠️ SECRÈTE

### 2. Clé API Venice

1. Allez sur [venice.ai](https://venice.ai)
2. Créez un compte (si nécessaire)
3. Allez dans les paramètres de votre compte
4. Section **API Keys**
5. Créez une nouvelle clé → `VENICE_API_KEY`

### 3. Clé API Etherscan

1. Allez sur [etherscan.io](https://etherscan.io)
2. Créez un compte (gratuit)
3. **My Profile** → **API Keys**
4. Cliquez sur **+ Add** pour créer une clé
5. Donnez-lui un nom et copiez-la → `ETHERSCAN_API_KEY`

### 4. Adresse Ethereum

Utilisez votre portefeuille existant (MetaMask, Trust Wallet, etc.) :
- Ouvrez votre portefeuille
- Copiez votre adresse publique (commence par `0x`)
- Collez-la dans → `NEXT_PUBLIC_WALLET_ADDRESS`

⚠️ **Important** : Cette adresse doit pouvoir recevoir des tokens USDT (ERC-20)

---

## ✅ Checklist de Déploiement

Avant de déployer, assurez-vous d'avoir :

- [ ] Créé un projet Supabase
- [ ] Exécuté le script SQL `supabase-setup.sql`
- [ ] Récupéré les 3 clés Supabase
- [ ] Obtenu une clé API Venice
- [ ] Obtenu une clé API Etherscan
- [ ] Préparé votre adresse Ethereum
- [ ] Créé un compte Vercel
- [ ] Importé le projet GitHub dans Vercel
- [ ] Ajouté toutes les variables d'environnement
- [ ] Lancé le déploiement

---

## 🎯 Après le Déploiement

### Configuration Finale

1. **Récupérez votre URL Vercel** (ex: `https://dark-gpt-app.vercel.app`)
2. **Mettez à jour** `NEXT_PUBLIC_BASE_URL` dans Vercel avec cette URL
3. **Redéployez** pour appliquer les changements
4. **Dans Supabase** :
   - Allez dans **Authentication** → **URL Configuration**
   - Mettez votre URL Vercel dans "Site URL"
   - Ajoutez `https://votre-url.vercel.app/auth/callback` dans "Redirect URLs"

### Test de l'Application

1. Ouvrez votre URL Vercel
2. Créez un compte
3. Vérifiez que vous avez 3 crédits
4. Testez une requête au chatbot
5. Vérifiez que le crédit diminue

---

## 💡 Comment Fonctionne le Système de Paiement

### Flux Utilisateur

1. **Inscription** → 3 crédits gratuits
2. **Utilisation** → Chaque requête = -1 crédit
3. **Crédits épuisés** → Bouton "S'abonner" apparaît
4. **Paiement** → Envoie 9 USDT à votre adresse Ethereum
5. **Vérification** → Clique sur "Vérifier le paiement"
6. **Activation** → +5 crédits ajoutés automatiquement

### Vérification Automatique

L'API Etherscan vérifie :
- ✅ Montant correct (9 USDT ±1%)
- ✅ Envoyé à votre adresse
- ✅ Transaction récente (moins d'1 heure)
- ✅ Sur le réseau Ethereum

---

## 🔧 Dépannage Rapide

### Le site ne se charge pas
→ Vérifiez les logs dans Vercel : **Deployments** → **Functions**

### Erreur "Profil non trouvé"
→ Vérifiez que le script SQL a été exécuté dans Supabase

### Le chatbot ne répond pas
→ Vérifiez que `VENICE_API_KEY` est correcte dans Vercel

### La vérification de paiement échoue
→ Vérifiez que `ETHERSCAN_API_KEY` et `NEXT_PUBLIC_WALLET_ADDRESS` sont correctes

---

## 📚 Documentation Complète

Pour plus de détails, consultez :

- **DEPLOYMENT_GUIDE.md** : Guide de déploiement détaillé
- **README.md** : Documentation technique complète
- **supabase-setup.sql** : Script SQL commenté

---

## 🎉 Vous êtes Prêt !

Tout est configuré et prêt à être déployé. Suivez simplement les 3 étapes ci-dessus et votre application sera en ligne en moins de 20 minutes.

**Besoin d'aide ?** Consultez le **DEPLOYMENT_GUIDE.md** pour des instructions détaillées.

Bon déploiement ! 🚀

