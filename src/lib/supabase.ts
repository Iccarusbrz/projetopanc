import { createClient } from '@supabase/supabase-js';

// Usamos import.meta.env.VITE_* para acessar as variáveis de ambiente no Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let supabaseClient: any = null;

if (supabaseUrl && supabaseKey) {
  try {
    supabaseClient = createClient(supabaseUrl, supabaseKey);
  } catch (err) {
    console.error("Erro ao criar cliente Supabase:", err);
  }
}

if (!supabaseClient) {
  console.warn("Aviso: Variáveis de ambiente do Supabase não encontradas ou inválidas. O site funcionará no modo visitante local.");
  
  // Cliente Mock para evitar erros em tempo de execução se as chaves estiverem vazias
  supabaseClient = {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signOut: async () => ({ error: null }),
      signInWithPassword: async () => ({ data: { user: null }, error: new Error("Supabase não configurado") }),
      signUp: async () => ({ data: { user: null }, error: new Error("Supabase não configurado") }),
    },
    from: () => {
      const chain: any = {
        select: () => chain,
        update: () => Promise.resolve({ data: null, error: null }),
        upsert: () => Promise.resolve({ data: null, error: null }),
        eq: () => chain,
        single: () => Promise.resolve({ data: null, error: { code: 'PGRST116', message: 'No rows' } }),
      };
      return chain;
    }
  };
}

export const supabase = supabaseClient;
