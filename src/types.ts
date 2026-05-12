export interface Trilha {
  id: string;
  titulo: string;
  descricao: string;
  nivel: 'Básico' | 'Médio' | 'Avançado';
  cor: string;
  icone: string;
}

export interface Historia {
  id: string;
  bairro: string;
  autor: string;
  titulo: string;
  resumo: string;
  audioUrl?: string;
  videoUrl?: string;
}

export interface Evento {
  id: string;
  titulo: string;
  data: string;
  local: string;
  categoria: string;
}

export interface KPI {
  label: string;
  value: number;
  target: number;
  unit: string;
}

export interface Receita {
  id: string;
  nome: string;
  pancPrincipal: string;
  tempo: string;
  dificuldade: 'Fácil' | 'Médio' | 'Difícil';
  porcoes: string;
  ingredientes: string[];
  modoPreparo: string[];
  imagem: string;
  arquivoUrl?: string;
  requiresChecklist?: boolean;
}

export interface EBook {
  id: string;
  titulo: string;
  descricao?: string;
  arquivoUrl: string;
  tamanho: string;
}
