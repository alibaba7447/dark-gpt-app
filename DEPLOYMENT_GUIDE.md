# 🚀 Guide de Déploiement - Dark GPT

Ce guide vous accompagne pas à pas pour déployer votre application Dark GPT sur Vercel.

---

## 📋 Checklist Avant le Déploiement

Avant de commencer, assurez-vous d'avoir :

- ✅ Un compte Supabase créé
- ✅ Une clé API Venice (pour le chatbot IA)
- ✅ Une clé API Etherscan (pour la vérification des paiements)
- ✅ Une adresse de portefeuille Ethereum (pour recevoir les paiements USDT)
- ✅ Un compte Vercel (gratuit)

---

## Étape 1 : Configuration de Supabase

### 1.1 Créer un Projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Cliquez sur "New Project"
3. Choisissez un nom pour votre projet (ex: `dark-gpt`)
4. Définissez un mot de passe de base de données (notez-le bien !)
5. Choisissez une région proche de vos utilisateurs
6. Cliquez sur "Create new project"

### 1.2 Exécuter le Script SQL

1. Une fois le projet créé, allez dans **SQL Editor** (dans le menu de gauche)
2. Cliquez sur "New query"
3. Ouvrez le fichier `supabase-setup.sql` de votre dépôt GitHub
4. Copiez tout le contenu et collez-le dans l'éditeur SQL
5. Cliquez sur **"Run"** (ou appuyez sur Ctrl+Enter)
6. Vous devriez voir un message de succès

### 1.3 Récupérer vos Clés API Supabase

1. Allez dans **Settings** > **API** (dans le menu de gauche)
2. Notez les informations suivantes :
   - **Project URL** (ex: `https://xxxxx.supabase.co`)
   - **anon public** (clé publique)
   - **service_role** (clé secrète - NE PAS PARTAGER)

---

## Étape 2 : Obtenir vos Clés API

### 2.1 Clé API Venice

1. Allez sur [venice.ai](https://venice.ai)
2. Créez un compte ou connectez-vous
3. Allez dans les paramètres de votre compte
4. Générez une nouvelle clé API
5. Copiez et sauvegardez cette clé

### 2.2 Clé API Etherscan

1. Allez sur [etherscan.io](https://etherscan.io)
2. Créez un compte (gratuit)
3. Allez dans **My Profile** > **API Keys**
4. Cliquez sur "Add" pour créer une nouvelle clé API
5. Donnez-lui un nom (ex: "Dark GPT")
6. Copiez et sauvegardez cette clé

### 2.3 Adresse de Portefeuille Ethereum

Vous aurez besoin d'une adresse Ethereum pour recevoir les paiements USDT :

- Si vous avez déjà un portefeuille (MetaMask, Trust Wallet, etc.), utilisez votre adresse publique
- **Important** : Assurez-vous que cette adresse peut recevoir des tokens ERC-20 (USDT)
- Format : `0x...` (42 caractères)

---

## Étape 3 : Déploiement sur Vercel

### 3.1 Connecter votre Compte GitHub à Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur "Sign Up" (ou "Log In" si vous avez déjà un compte)
3. Choisissez "Continue with GitHub"
4. Autorisez Vercel à accéder à votre compte GitHub

### 3.2 Importer votre Projet

1. Sur le tableau de bord Vercel, cliquez sur **"Add New..."** > **"Project"**
2. Cherchez le dépôt `dark-gpt-app` dans la liste
3. Cliquez sur **"Import"**

### 3.3 Configurer les Variables d'Environnement

**IMPORTANT** : Avant de déployer, vous devez configurer toutes les variables d'environnement.

1. Dans la section "Configure Project", dépliez **"Environment Variables"**
2. Ajoutez les variables suivantes **une par une** :

| Nom de la Variable | Valeur | Description |
|-------------------|--------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxxx.supabase.co` | URL de votre projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | Clé publique Supabase (anon) |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJ...` | Clé service_role Supabase (SECRÈTE) |
| `VENICE_API_KEY` | `vsk_...` | Votre clé API Venice |
| `ETHERSCAN_API_KEY` | `XXX...` | Votre clé API Etherscan |
| `NEXT_PUBLIC_WALLET_ADDRESS` | `0x...` | Votre adresse Ethereum pour recevoir USDT |
| `NEXT_PUBLIC_BASE_URL` | *(laisser vide pour l'instant)* | Sera rempli après le déploiement |

**Comment ajouter une variable :**
- Tapez le nom dans "Key"
- Collez la valeur dans "Value"
- Cliquez sur "Add"
- Répétez pour chaque variable

### 3.4 Déployer

1. Une fois toutes les variables ajoutées, cliquez sur **"Deploy"**
2. Attendez quelques minutes pendant que Vercel construit et déploie votre application
3. Une fois terminé, vous verrez un message de succès avec une URL

### 3.5 Mettre à Jour l'URL de Base

1. Copiez l'URL de votre déploiement (ex: `https://dark-gpt-app.vercel.app`)
2. Allez dans **Settings** > **Environment Variables**
3. Trouvez `NEXT_PUBLIC_BASE_URL`
4. Cliquez sur les trois points (...) > **Edit**
5. Collez votre URL Vercel
6. Cliquez sur **Save**
7. Allez dans **Deployments** et cliquez sur **"Redeploy"** pour le dernier déploiement

---

## Étape 4 : Configuration Finale de Supabase

### 4.1 Ajouter l'URL de Callback pour l'Authentification

1. Retournez sur votre projet Supabase
2. Allez dans **Authentication** > **URL Configuration**
3. Dans "Site URL", mettez votre URL Vercel : `https://dark-gpt-app.vercel.app`
4. Dans "Redirect URLs", ajoutez :
   - `https://dark-gpt-app.vercel.app/auth/callback`
   - `http://localhost:3000/auth/callback` (pour le développement local)
5. Cliquez sur **Save**

---

## ✅ Vérification

Votre application est maintenant déployée ! Testez-la :

1. Ouvrez votre URL Vercel dans un navigateur
2. Cliquez sur "S'inscrire" et créez un compte
3. Vérifiez que vous recevez 3 crédits gratuits
4. Testez une requête au chatbot
5. Vérifiez que le compteur de crédits diminue

---

## 🔧 Dépannage

### Erreur "Profil non trouvé"

- Vérifiez que le script SQL a bien été exécuté dans Supabase
- Vérifiez que les clés Supabase sont correctes dans Vercel

### Erreur "Configuration API manquante"

- Vérifiez que toutes les variables d'environnement sont bien configurées dans Vercel
- Assurez-vous qu'il n'y a pas d'espaces avant ou après les valeurs

### Le chatbot ne répond pas

- Vérifiez que votre clé API Venice est valide
- Consultez les logs dans Vercel : **Deployments** > **[votre déploiement]** > **Functions**

### La vérification de paiement ne fonctionne pas

- Vérifiez que votre clé API Etherscan est valide
- Assurez-vous que l'adresse du portefeuille est correcte
- Les transactions peuvent prendre quelques minutes pour apparaître sur Etherscan

---

## 📞 Support

Si vous rencontrez des problèmes :

1. Consultez les logs dans Vercel
2. Vérifiez la console du navigateur (F12)
3. Ouvrez une issue sur GitHub

---

## 🎉 Félicitations !

Votre application Dark GPT est maintenant en ligne et fonctionnelle !

**Prochaines étapes :**
- Personnalisez le design selon vos préférences
- Ajoutez un nom de domaine personnalisé dans Vercel
- Configurez des alertes pour les paiements reçus
- Ajoutez des analytics pour suivre l'utilisation

Bon développement ! 🚀

