-- ============================================
-- Script de configuration Supabase pour Dark GPT
-- ============================================
-- 
-- Instructions:
-- 1. Allez sur votre projet Supabase
-- 2. Cliquez sur "SQL Editor" dans le menu de gauche
-- 3. Créez une nouvelle requête
-- 4. Copiez-collez ce script complet
-- 5. Cliquez sur "Run" pour l'exécuter
--
-- ============================================

-- 1. Créer la table pour les profils utilisateurs
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  subscription_status TEXT DEFAULT 'free' CHECK (subscription_status IN ('free', 'active', 'expired')),
  credits_left INT DEFAULT 3 CHECK (credits_left >= 0)
);

-- 2. Activer Row Level Security (RLS) pour la sécurité
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. Créer une fonction pour gérer automatiquement les nouveaux utilisateurs
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, created_at, updated_at, subscription_status, credits_left)
  VALUES (NEW.id, NOW(), NOW(), 'free', 3);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. Créer un trigger qui s'exécute après chaque nouvelle inscription
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 5. Créer une fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 6. Créer un trigger pour mettre à jour updated_at automatiquement
DROP TRIGGER IF EXISTS on_profile_updated ON public.profiles;
CREATE TRIGGER on_profile_updated
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- 7. Politique RLS : Les utilisateurs peuvent voir leur propre profil
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile"
  ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

-- 8. Politique RLS : Les utilisateurs peuvent mettre à jour leur propre profil
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id);

-- 9. Politique RLS : Permettre l'insertion automatique via le trigger
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON public.profiles;
CREATE POLICY "Enable insert for authenticated users only"
  ON public.profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- 10. Créer un index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_profiles_subscription_status 
  ON public.profiles(subscription_status);

CREATE INDEX IF NOT EXISTS idx_profiles_credits_left 
  ON public.profiles(credits_left);

-- ============================================
-- Configuration terminée avec succès !
-- ============================================
-- 
-- Prochaines étapes:
-- 1. Récupérez vos clés API dans Settings > API
-- 2. Configurez les variables d'environnement dans Vercel
-- 3. Déployez votre application
--
-- ============================================

