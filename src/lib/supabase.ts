import { createClient } from '@supabase/supabase-js';

// Usamos import.meta.env.VITE_* para acessar as variáveis de ambiente no Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseKey) {
  console.warn("Aviso: Variáveis de ambiente do Supabase não encontradas. Certifique-se de preencher o arquivo .env.");
}

export const supabase = createClient(supabaseUrl, supabaseKey);
