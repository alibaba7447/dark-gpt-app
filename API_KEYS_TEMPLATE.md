# 🔑 Template des Clés API - Dark GPT

Ce document vous aide à organiser toutes vos clés API avant le déploiement.

⚠️ **IMPORTANT** : Ne partagez JAMAIS ce fichier une fois rempli ! Il contient des informations sensibles.

---

## 📋 Checklist des Clés API

Cochez au fur et à mesure que vous obtenez chaque clé :

- [ ] Clés Supabase (3 clés)
- [ ] Clé API Venice
- [ ] Clé API Etherscan
- [ ] Adresse Ethereum

---

## 1️⃣ Supabase

### Où les obtenir ?
1. Créez un projet sur [supabase.com](https://supabase.com)
2. Allez dans **Settings** → **API**

### Clés à copier :

```
NEXT_PUBLIC_SUPABASE_URL=
```
**Exemple** : `https://abcdefghijklmnop.supabase.co`

```
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```
**Exemple** : `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6...`

```
SUPABASE_SERVICE_ROLE_KEY=
```
**Exemple** : `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6...`

⚠️ **La clé service_role est SECRÈTE** : Ne la partagez jamais !

---

## 2️⃣ Venice AI

### Où l'obtenir ?
1. Créez un compte sur [venice.ai](https://venice.ai)
2. Allez dans les paramètres de votre compte
3. Section **API Keys**
4. Créez une nouvelle clé

### Clé à copier :

```
VENICE_API_KEY=
```
**Exemple** : `vsk_1234567890abcdefghijklmnopqrstuvwxyz`

**Lien direct** : [venice.ai/settings/api](https://venice.ai/settings/api) (une fois connecté)

---

## 3️⃣ Etherscan

### Où l'obtenir ?
1. Créez un compte sur [etherscan.io](https://etherscan.io)
2. Allez dans **My Profile** → **API Keys**
3. Cliquez sur **+ Add** pour créer une nouvelle clé
4. Donnez-lui un nom (ex: "Dark GPT")

### Clé à copier :

```
ETHERSCAN_API_KEY=
```
**Exemple** : `ABC123DEF456GHI789JKL012MNO345PQR`

**Lien direct** : [etherscan.io/myapikey](https://etherscan.io/myapikey) (une fois connecté)

💡 **Astuce** : L'API Etherscan gratuite permet 5 requêtes par seconde, ce qui est largement suffisant.

---

## 4️⃣ Adresse Ethereum

### Où l'obtenir ?
Utilisez votre portefeuille crypto existant (MetaMask, Trust Wallet, Coinbase Wallet, etc.)

### Adresse à copier :

```
NEXT_PUBLIC_WALLET_ADDRESS=
```
**Exemple** : `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb`

### Comment trouver votre adresse ?

**MetaMask** :
1. Ouvrez l'extension MetaMask
2. Cliquez sur le nom de votre compte en haut
3. Votre adresse apparaît (commence par `0x`)
4. Cliquez dessus pour la copier

**Trust Wallet** :
1. Ouvrez l'application
2. Sélectionnez Ethereum
3. Appuyez sur "Recevoir"
4. Copiez l'adresse affichée

**Coinbase Wallet** :
1. Ouvrez l'application
2. Appuyez sur "Recevoir"
3. Sélectionnez Ethereum
4. Copiez l'adresse

⚠️ **IMPORTANT** :
- Cette adresse doit pouvoir recevoir des tokens **ERC-20** (USDT)
- Vérifiez que c'est bien une adresse **Ethereum** (pas BSC, pas Polygon)
- Ne partagez JAMAIS votre clé privée, seulement l'adresse publique

---

## 5️⃣ URL de Base (Après Déploiement)

Cette variable sera remplie **après** votre premier déploiement sur Vercel.

```
NEXT_PUBLIC_BASE_URL=
```
**Exemple** : `https://dark-gpt-app.vercel.app`

**Comment l'obtenir** :
1. Déployez d'abord sur Vercel avec les autres variables
2. Vercel vous donnera une URL (ex: `https://votre-app.vercel.app`)
3. Retournez dans Vercel → **Settings** → **Environment Variables**
4. Modifiez `NEXT_PUBLIC_BASE_URL` avec cette URL
5. Redéployez

---

## 📝 Format Final pour Vercel

Une fois toutes les clés obtenues, voici le format à utiliser dans Vercel :

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VENICE_API_KEY=vsk_...
ETHERSCAN_API_KEY=ABC123...
NEXT_PUBLIC_WALLET_ADDRESS=0x...
NEXT_PUBLIC_BASE_URL=https://votre-app.vercel.app
```

---

## ✅ Vérification Avant Déploiement

Avant de déployer sur Vercel, assurez-vous que :

- [ ] Toutes les variables ci-dessus sont remplies
- [ ] Aucune variable ne contient d'espaces avant ou après
- [ ] L'URL Supabase commence par `https://`
- [ ] L'adresse Ethereum commence par `0x` et fait 42 caractères
- [ ] Vous avez bien exécuté le script SQL dans Supabase

---

## 🔒 Sécurité

### À NE JAMAIS PARTAGER :
- ❌ `SUPABASE_SERVICE_ROLE_KEY`
- ❌ `VENICE_API_KEY`
- ❌ `ETHERSCAN_API_KEY`
- ❌ Votre clé privée de portefeuille

### Peut être public :
- ✅ `NEXT_PUBLIC_SUPABASE_URL`
- ✅ `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- ✅ `NEXT_PUBLIC_WALLET_ADDRESS`
- ✅ `NEXT_PUBLIC_BASE_URL`

💡 **Astuce** : Les variables commençant par `NEXT_PUBLIC_` sont visibles côté client (navigateur). Les autres restent secrètes côté serveur.

---

## 🆘 Aide

### Problème avec Supabase ?
- Vérifiez que votre projet est bien créé
- Assurez-vous d'être dans la bonne section : **Settings** → **API**
- Les clés sont longues (plusieurs centaines de caractères)

### Problème avec Venice ?
- Vérifiez que votre compte est activé
- Certaines clés API nécessitent une vérification email
- Consultez la documentation : [docs.venice.ai](https://docs.venice.ai)

### Problème avec Etherscan ?
- La création de compte est gratuite
- Vous pouvez créer jusqu'à 3 clés API gratuites
- La clé est activée immédiatement

### Problème avec le portefeuille ?
- Si vous n'avez pas de portefeuille, créez-en un sur [metamask.io](https://metamask.io)
- L'adresse publique est sans danger à partager
- Ne confondez pas avec la phrase de récupération (seed phrase)

---

## 📞 Support

Si vous êtes bloqué :
1. Consultez le **DEPLOYMENT_GUIDE.md** pour plus de détails
2. Vérifiez les logs d'erreur dans Vercel
3. Ouvrez une issue sur GitHub

---

**Prêt à déployer ?** Une fois ce fichier rempli, suivez le **QUICK_START.md** ! 🚀

