// ─── Lógica de Pontuação das Escalas Clínicas ────────────────────────────────

// ─── Beck (BDI-II) ────────────────────────────────────────────────────────────
export function scoreBeck(itens: number[]): { score: number; nivel: 'minimo' | 'leve' | 'moderado' | 'grave' } {
  const score = itens.reduce((acc, v) => acc + v, 0);
  const nivel =
    score <= 13 ? 'minimo' :
    score <= 19 ? 'leve' :
    score <= 28 ? 'moderado' : 'grave';
  return { score, nivel };
}

// ─── IDATE ────────────────────────────────────────────────────────────────────
export function scoreIDATE(itens_estado: number[], itens_traco: number[]): { score_estado: number; score_traco: number } {
  const score_estado = itens_estado.reduce((a, b) => a + b, 0);
  const score_traco = itens_traco.reduce((a, b) => a + b, 0);
  return { score_estado, score_traco };
}

// ─── ACSP (Craving) ───────────────────────────────────────────────────────────
export function scoreACSP(itens: number[]): { score: number; flag_risco: boolean } {
  const score = itens.reduce((a, b) => a + b, 0);
  return { score, flag_risco: score > 72 };
}

// ─── QAEX (Reinserção) ────────────────────────────────────────────────────────
export function scoreQAEX(dados: {
  moradia: string;
  emprego: string;
  renda_mensal?: number;
  vinculos_familiares: number;
  vinculos_sociais: number;
  abstinente: boolean;
  recaida_periodo: boolean;
}): number {
  let score = 0;
  // Moradia (0-25)
  const moradiaMap: Record<string, number> = { propria: 25, alugada: 20, familiar: 15, abrigo: 5, rua: 0 };
  score += moradiaMap[dados.moradia] ?? 0;
  // Emprego (0-25)
  const empregoMap: Record<string, number> = { formal: 25, informal: 15, autonomo: 15, desempregado: 0 };
  score += empregoMap[dados.emprego] ?? 0;
  // Vínculos (0-30)
  score += (dados.vinculos_familiares / 3) * 15;
  score += (dados.vinculos_sociais / 3) * 15;
  // Abstinência (0-20)
  score += dados.abstinente ? 20 : 0;
  score -= dados.recaida_periodo ? 10 : 0;
  return Math.max(0, Math.min(100, Math.round(score)));
}

// ─── Itens das Escalas para MVP ──────────────────────────────────────────────

export const BECK_ITENS = [
  'Tristeza', 'Pessimismo', 'Sentimento de fracasso', 'Perda de prazer',
  'Sentimentos de culpa', 'Sentimentos de punição', 'Autoestima', 'Autocrítica',
  'Pensamentos suicidas', 'Choro', 'Agitação', 'Perda de interesse',
  'Indecisão', 'Inutilidade', 'Perda de energia', 'Mudanças no sono',
  'Irritabilidade', 'Mudanças no apetite', 'Dificuldade de concentração',
  'Cansaço', 'Perda de interesse sexual',
];

export const IDATE_ITENS_ESTADO = [
  'Sinto-me calmo(a)', 'Sinto-me seguro(a)', 'Estou tenso(a)',
  'Sinto-me sobrecarregado(a)', 'Sinto-me à vontade', 'Sinto-me perturbado(a)',
  'Preocupo-me com possíveis infortúnios', 'Sinto-me satisfeito(a)',
  'Sinto-me amedrontado(a)', 'Sinto-me confortável', 'Sinto-me autoconfiante',
  'Sinto-me nervoso(a)', 'Estou agitado(a)', 'Sinto-me indeciso(a)',
  'Estou relaxado(a)', 'Sinto-me contente', 'Estou preocupado(a)',
  'Sinto-me confuso(a)', 'Sinto-me tranquilo(a)', 'Sinto-me bem',
];

export const ACSP_ITENS_AMOSTRA = [
  'Sinto vontade de usar a substância', 'Tenho dificuldade de parar de pensar nisso',
  'Meu corpo pede a substância', 'Fico irritado quando não uso',
  'Perco o controle quando começo', 'Sinto falta do efeito que ela dá',
];
