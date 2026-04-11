// ─── Modelos de Dados IPH Egresso ─────────────────────────────────────────

export interface Egresso {
  _id: string;
  _rev?: string;
  tipo: 'egresso';
  nome: string;
  cpf: string; // armazenado criptografado
  alta_date: string; // ISO 8601
  ct_id: string;
  ct_nome: string;
  status: 'ativo' | 'inativo' | 'readmitido';
  contato: string;
  criado_em: string;
}

export interface CheckinEMA {
  _id: string;
  _rev?: string;
  tipo: 'checkin_ema';
  egresso_id: string;
  timestamp: string;
  humor: 1 | 2 | 3 | 4 | 5; // 1=muito ruim, 5=muito bom
  craving: number; // 0-10
  dormiu_bem: boolean;
  atividade_fisica: boolean;
  notas?: string;
}

export interface LeituraBLE {
  _id: string;
  _rev?: string;
  tipo: 'leitura_ble';
  egresso_id: string;
  timestamp: string;
  eda_micros: number; // condutância eletrodérmica em microsiemens
  pico_detectado: boolean;
  raw_values: number[];
}

export interface RespostaQAEX {
  _id: string;
  _rev?: string;
  tipo: 'resposta_qaex';
  egresso_id: string;
  periodo: '3m' | '6m' | '9m' | '12m';
  timestamp: string;
  moradia: 'propria' | 'alugada' | 'familiar' | 'abrigo' | 'rua';
  emprego: 'formal' | 'informal' | 'autonomo' | 'desempregado';
  renda_mensal?: number;
  vinculos_familiares: 0 | 1 | 2 | 3; // 0=nenhum, 3=forte
  vinculos_sociais: 0 | 1 | 2 | 3;
  score_reinserção: number; // 0-100
  abstinente: boolean;
  recaida_periodo: boolean;
}

export interface RespostaACSP {
  _id: string;
  _rev?: string;
  tipo: 'resposta_acsp';
  egresso_id: string;
  timestamp: string;
  itens: number[]; // 36 itens, 0-4 cada
  score_total: number;
  flag_risco: boolean; // score > 72
}

export interface RespostaBeck {
  _id: string;
  _rev?: string;
  tipo: 'resposta_beck';
  egresso_id: string;
  timestamp: string;
  itens: number[]; // 21 itens, 0-3 cada
  score_total: number;
  nivel: 'minimo' | 'leve' | 'moderado' | 'grave';
}

export interface RespostaIDATE {
  _id: string;
  _rev?: string;
  tipo: 'resposta_idate';
  egresso_id: string;
  timestamp: string;
  itens_estado: number[]; // 20 itens estado, 1-4
  itens_traco: number[]; // 20 itens traço, 1-4
  score_estado: number;
  score_traco: number;
}

export interface ComentarioCCI {
  _id: string;
  autor_id: string;
  autor_nome: string;
  papel_autor: 'egresso' | 'clinico' | 'coordenador' | 'comunidade';
  texto: string;
  timestamp: string;
}

export interface ItemCCI {
  _id: string;
  _rev?: string;
  tipo: 'item_cci';
  egresso_id: string;
  timestamp: string;
  categoria: 'reivindicacao' | 'preocupacao' | 'questao';
  texto: string;
  status: 'novo' | 'em_analise' | 'respondido';
  resposta?: string;
  respondido_em?: string;
  indicacao_contraste?: string;
  // Novos campos para a Comunidade de Recuperação Digital:
  anonimo?: boolean;
  comentarios?: ComentarioCCI[];
  tags?: string[];
}

export interface Usuario {
  _id: string;
  _rev?: string;
  tipo: 'usuario';
  nome: string;
  email: string;
  papel: 'egresso' | 'clinico' | 'coordenador';
  egresso_id?: string; // apenas para papel egresso
  token?: string;
}

// ─── Tipos de UI ─────────────────────────────────────────────────────────────

export type SyncStatus = 'online' | 'offline' | 'syncing' | 'error';

export type AlertLevel = 'normal' | 'atencao' | 'critico';

export interface EMAHistoricoItem {
  data: string;
  humor: number;
  craving: number;
}

export interface KPIDashboard {
  dias_abstinente: number;
  media_humor_7d: number;
  checkins_realizados: number;
  proxima_escala: string;
  alertas: AlertItem[];
}

export interface AlertItem {
  tipo: string;
  mensagem: string;
  nivel: AlertLevel;
  timestamp: string;
}
