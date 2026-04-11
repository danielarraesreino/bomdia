'use client';

// ─── Camada PouchDB — Abstração de CRUD ────────────────────────────────────
// Importação dinâmica para evitar SSR no Next.js

import type {
  CheckinEMA,
  LeituraBLE,
  RespostaACSP,
  RespostaBeck,
  RespostaIDATE,
  RespostaQAEX,
  ItemCCI,
  Egresso,
} from '@/types';

let db: PouchDB.Database | null = null;

export async function getDB(): Promise<PouchDB.Database> {
  if (db) return db;

  const PouchDB = (await import('pouchdb')).default;
  const PouchDBFind = (await import('pouchdb-find')).default;

  PouchDB.plugin(PouchDBFind);

  db = new PouchDB('iph_egresso', {
    auto_compaction: true,
  });

  // TAREFA 1: Sincronização Automática com CouchDB (Resiliência Offline)
  const remoteDBUrl = process.env.NEXT_PUBLIC_COUCHDB_URL || 'http://localhost:5984/iph_egresso_remote';
  if (process.env.NEXT_PUBLIC_COUCHDB_URL) {
    db.sync(remoteDBUrl, {
      live: true,
      retry: true,
    }).on('change', (info) => {
      console.log('[IPH DB] Sync change:', info);
    }).on('error', (err) => {
      console.error('[IPH DB] Sync error (offline mode active):', err);
    });
  }

  // Criar índices essenciais
  await db.createIndex({ index: { fields: ['tipo', 'egresso_id', 'timestamp'] } });
  await db.createIndex({ index: { fields: ['tipo', 'timestamp'] } });

  console.log('[IPH DB] PouchDB inicializado localmente. Pronto para Offline-First.');
  return db;
}

// ─── CRUD Genérico ───────────────────────────────────────────────────────────

export async function salvar<T extends { _id: string }>(doc: T): Promise<T & { _rev: string }> {
  const db = await getDB();
  const result = await db.put(doc);
  return { ...doc, _rev: result.rev };
}

export async function buscarPorId<T>(id: string): Promise<T | null> {
  const db = await getDB();
  try {
    return await db.get<T>(id);
  } catch {
    return null;
  }
}

export async function listarPorTipo<T>(tipo: string, limite = 50): Promise<T[]> {
  const db = await getDB();
  const result = await db.find({
    selector: { tipo },
    limit: limite,
    sort: [{ timestamp: 'desc' }],
  });
  return result.docs as T[];
}

export async function deletar(id: string, rev: string): Promise<void> {
  const db = await getDB();
  await db.remove(id, rev);
}

// ─── Acesso Tipado ───────────────────────────────────────────────────────────

export async function salvarCheckin(dados: Omit<CheckinEMA, '_id' | '_rev'>): Promise<CheckinEMA> {
  const doc: CheckinEMA = {
    ...dados,
    _id: `checkin_${Date.now()}_${Math.random().toString(36).slice(2)}`,
  };
  return salvar(doc);
}

export async function listarCheckins(egresso_id: string, dias = 30): Promise<CheckinEMA[]> {
  const db = await getDB();
  const desde = new Date(Date.now() - dias * 86400000).toISOString();
  const result = await db.find({
    selector: { tipo: 'checkin_ema', egresso_id, timestamp: { $gte: desde } },
    sort: [{ timestamp: 'desc' }],
  });
  return result.docs as CheckinEMA[];
}

export async function salvarLeituraBLE(dados: Omit<LeituraBLE, '_id' | '_rev'>): Promise<LeituraBLE> {
  const doc: LeituraBLE = {
    ...dados,
    _id: `ble_${Date.now()}_${Math.random().toString(36).slice(2)}`,
  };
  return salvar(doc);
}

export async function salvarRespostaACSP(dados: Omit<RespostaACSP, '_id' | '_rev'>): Promise<RespostaACSP> {
  const doc: RespostaACSP = { ...dados, _id: `acsp_${Date.now()}` };
  return salvar(doc);
}

export async function salvarRespostaBeck(dados: Omit<RespostaBeck, '_id' | '_rev'>): Promise<RespostaBeck> {
  const doc: RespostaBeck = { ...dados, _id: `beck_${Date.now()}` };
  return salvar(doc);
}

export async function salvarRespostaIDATE(dados: Omit<RespostaIDATE, '_id' | '_rev'>): Promise<RespostaIDATE> {
  const doc: RespostaIDATE = { ...dados, _id: `idate_${Date.now()}` };
  return salvar(doc);
}

export async function salvarRespostaQAEX(dados: Omit<RespostaQAEX, '_id' | '_rev'>): Promise<RespostaQAEX> {
  const doc: RespostaQAEX = { ...dados, _id: `qaex_${Date.now()}` };
  return salvar(doc);
}

export async function salvarItemCCI(dados: Omit<ItemCCI, '_id' | '_rev'>): Promise<ItemCCI> {
  const doc: ItemCCI = { ...dados, _id: `cci_${Date.now()}` };
  return salvar(doc);
}

export async function listarItensCCI(egresso_id?: string): Promise<ItemCCI[]> {
  const db = await getDB();
  // Se não passar id, lista de todos para o feed coletivo
  const selector = egresso_id ? { tipo: 'item_cci', egresso_id } : { tipo: 'item_cci' };
  const result = await db.find({
    selector,
    sort: [{ timestamp: 'desc' }],
  });
  return result.docs as ItemCCI[];
}

export async function comentarItemCCI(item_id: string, comentario: import('@/types').ComentarioCCI): Promise<ItemCCI> {
  const db = await getDB();
  const item = await db.get<ItemCCI>(item_id);
  
  if (!item.comentarios) {
    item.comentarios = [];
  }
  
  item.comentarios.push(comentario);
  
  const result = await db.put(item);
  return { ...item, _rev: result.rev };
}

export async function obterEgresso(egresso_id: string): Promise<Egresso | null> {
  return buscarPorId<Egresso>(egresso_id);
}

// Dados mock do egresso para MVP
export const EGRESSO_MOCK: Egresso = {
  _id: 'egresso_001',
  tipo: 'egresso',
  nome: 'João Silva',
  cpf: '***.***.***-**',
  alta_date: '2024-01-15',
  ct_id: 'ct_campinas_001',
  ct_nome: 'CT Esperança Viva — Campinas',
  status: 'ativo',
  contato: '(19) 99999-9999',
  criado_em: new Date().toISOString(),
};
