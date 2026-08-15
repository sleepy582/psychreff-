// src/lib/api-client.ts

/**
 * Minimal PsyLog API client.
 *
 * This client intentionally only wraps fetch and centralizes the base URL.
 * Use the `inspect` scripts to generate `src/lib/schemas/psylog-openapi.d.ts` types first,
 * then you can wire typed parsers / zod validators against the generated types.
 */

const PSYLOG_BASE = process.env.PSYLOG_BASE || 'https://psylog.dev/api/v1';

async function apiGet(path: string) {
  const url = `${PSYLOG_BASE}${path}`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API request failed ${res.status} ${text}`);
  }
  return await res.json();
}

export async function fetchSubstances(params = '') {
  return apiGet(`/substances/${params}`);
}

export async function fetchSubstanceById(id) {
  return apiGet(`/substances/${id}/`);
}

export async function fetchCategories() {
  return apiGet(`/categories/`);
}

export async function fetchStructures() {
  return apiGet(`/structures/`);
}

export default {
  fetchSubstances,
  fetchSubstanceById,
  fetchCategories,
  fetchStructures,
};
