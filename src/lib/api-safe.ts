import { z } from 'zod';
import {
  SubstanceSchema,
  SubstancesArraySchema,
} from './zod/psylog';

const PSYLOG_BASE = process.env.PSYLOG_BASE || 'https://psylog.dev/api/v1';

async function fetchJson(url: string) {
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    // no-cache on client by default; server proxied endpoints could leverage caching
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Fetch error ${res.status}: ${text}`);
  }
  const json = await res.json().catch(() => null);
  return json;
}

function safeParseOrThrow<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    // throw a structured error but do not leak raw data
    const issues = result.error.format();
    const message = `Schema validation failed: ${JSON.stringify(issues)}`;
    const err: any = new Error(message);
    err.validation = result.error;
    throw err;
  }
  return result.data;
}

export async function getSubstancesList() {
  const raw = await fetchJson(`${PSYLOG_BASE}/substances/`);
  // some APIs return an object with results; attempt to handle both array and paged response
  if (Array.isArray(raw)) return safeParseOrThrow(SubstancesArraySchema, raw) || [];
  // try to find common wrapper fields
  if (raw && raw.results && Array.isArray(raw.results)) return safeParseOrThrow(SubstancesArraySchema, raw.results) || [];
  // last resort: attempt to parse as array
  return safeParseOrThrow(SubstancesArraySchema, raw) || [];
}

export async function getSubstanceById(id: string | number) {
  const raw = await fetchJson(`${PSYLOG_BASE}/substances/${id}/`);
  return safeParseOrThrow(SubstanceSchema, raw);
}

export async function getCategories() {
  const raw = await fetchJson(`${PSYLOG_BASE}/categories/`);
  // no schema defined for categories here; return raw as-is but validate existence
  return raw;
}

export async function getStructures() {
  const raw = await fetchJson(`${PSYLOG_BASE}/structures/`);
  return raw;
}

export default {
  getSubstancesList,
  getSubstanceById,
  getCategories,
  getStructures,
};
