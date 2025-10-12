import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();
    const supabase = createRouteHandlerClient({ cookies });

    // 1. Vérifier si l'utilisateur est connecté
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    // 2. Récupérer le profil de l'utilisateur
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('credits_left, subscription_status')
      .eq('id', session.user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ error: 'Profil non trouvé' }, { status: 500 });
    }

    // 3. Vérifier si l'utilisateur a des crédits ou un abonnement actif
    const hasAccess = profile.credits_left > 0 || profile.subscription_status === 'active';
    if (!hasAccess) {
      return NextResponse.json({ 
        error: 'Crédits épuisés. Veuillez vous abonner pour continuer.' 
      }, { status: 403 });
    }

    // 4. Appeler l'API Venice AI
    const veniceApiKey = process.env.VENICE_API_KEY;
    if (!veniceApiKey) {
      return NextResponse.json({ 
        error: 'Configuration API manquante. Veuillez configurer VENICE_API_KEY.' 
      }, { status: 500 });
    }

    try {
      const veniceResponse = await fetch('https://api.venice.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${veniceApiKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b',
          messages: [
            {
              role: 'system',
              content: 'Tu es Dark GPT, un assistant IA intelligent et serviable. Réponds de manière concise et précise.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1000,
        }),
      });

      if (!veniceResponse.ok) {
        const errorData = await veniceResponse.text();
        console.error('Venice API Error:', errorData);
        return NextResponse.json({ 
          error: 'Erreur lors de la communication avec le service IA. Veuillez réessayer.' 
        }, { status: 500 });
      }

      const veniceData = await veniceResponse.json();
      const reply = veniceData.choices?.[0]?.message?.content || 'Désolé, je n\'ai pas pu générer une réponse.';

      // 5. Décrémenter les crédits si ce n'est pas un abonné actif
      if (profile.subscription_status !== 'active') {
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ credits_left: profile.credits_left - 1 })
          .eq('id', session.user.id);

        if (updateError) {
          console.error('Error updating credits:', updateError);
        }
      }

      return NextResponse.json({ reply });

    } catch (apiError) {
      console.error('Venice API call failed:', apiError);
      return NextResponse.json({ 
        error: 'Erreur lors de la communication avec le service IA.' 
      }, { status: 500 });
    }

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ 
      error: 'Une erreur interne est survenue.' 
    }, { status: 500 });
  }
}

