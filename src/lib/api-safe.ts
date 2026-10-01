import fs from 'fs'
import path from 'path'
import { z } from 'zod'
import {
  SubstanceSchema,
  SubstancesArraySchema,
} from './zod/psylog'

const PSYLOG_BASE = process.env.PSYLOG_BASE || 'https://psylog.dev/api/v1'
const CACHE_DIR = path.join(process.cwd(), 'api-inspection')
const INDEX_FILE = path.join(CACHE_DIR, 'search-index.json')

async function fetchJson(url: string) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Fetch error ${res.status}: ${text}`)
  }
  return await res.json().catch(() => null)
}

function safeParseOrThrow<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data)
  if (!result.success) {
    const issues = result.error.format()
    const message = `Schema validation failed: ${JSON.stringify(issues)}`
    const err: any = new Error(message)
    err.validation = result.error
    throw err
  }
  return result.data
}

export async function getSubstancesList() {
  const raw = await fetchJson(`${PSYLOG_BASE}/substances/`)
  if (Array.isArray(raw)) return safeParseOrThrow(SubstancesArraySchema, raw) || []
  if (raw && raw.results && Array.isArray(raw.results)) return safeParseOrThrow(SubstancesArraySchema, raw.results) || []
  return safeParseOrThrow(SubstancesArraySchema, raw) || []
}

export async function getSubstanceById(id: string | number) {
  const raw = await fetchJson(`${PSYLOG_BASE}/substances/${id}/`)
  return safeParseOrThrow(SubstanceSchema, raw)
}

export async function getCategories() {
  const raw = await fetchJson(`${PSYLOG_BASE}/categories/`)
  return raw
}

export async function getStructures() {
  const raw = await fetchJson(`${PSYLOG_BASE}/structures/`)
  return raw
}

export async function buildSearchIndex(force = false) {
  try {
    if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true })
    if (!force && fs.existsSync(INDEX_FILE)) {
      const stat = fs.statSync(INDEX_FILE)
      const age = Date.now() - stat.mtime.getTime()
      // use cached index for up to 24 hours by default
      if (age < 1000 * 60 * 60 * 24) {
        const raw = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf-8'))
        return raw
      }
    }

    const list = await getSubstancesList()
    const index = list.map(s => ({
      id: s.id,
      name: s.name ?? null,
      aliases: s.aliases ?? [],
      category: s.category ?? null,
    }))
    fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2))
    return index
  } catch (err) {
    // on any failure, fallback to fetching live list (but do not cache)
    try {
      const list = await getSubstancesList()
      return list.map(s => ({ id: s.id, name: s.name ?? null, aliases: s.aliases ?? [], category: s.category ?? null }))
    } catch (e) {
      throw err
    }
  }
}

export default {
  getSubstancesList,
  getSubstanceById,
  getCategories,
  getStructures,
  buildSearchIndex,
}
