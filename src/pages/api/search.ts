// update search API to use cached index when available
import type { NextApiRequest, NextApiResponse } from 'next'
import fs from 'fs'
import path from 'path'
import api from '../../lib/api-safe'

const INDEX_FILE = path.join(process.cwd(), 'api-inspection', 'search-index.json')

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const q = String(req.query.q || '')
  if (!q) return res.status(200).json([])
  try {
    let list: any[] = []
    if (fs.existsSync(INDEX_FILE)) {
      const raw = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf-8'))
      list = raw
    } else {
      // build on the fly (slow)
      const subs = await api.getSubstancesList()
      list = subs.map((s:any) => ({ id: s.id, name: s.name, aliases: s.aliases ?? [], category: s.category }))
    }

    const term = q.toLowerCase()
    const results = list.filter(s => {
      if (!s) return false
      const name = (s.name ?? '').toLowerCase()
      if (name.includes(term)) return true
      const aliases = Array.isArray(s.aliases) ? s.aliases.join(' ').toLowerCase() : ''
      if (aliases.includes(term)) return true
      const cat = (s.category ?? '').toLowerCase()
      if (cat.includes(term)) return true
      return false
    }).slice(0, 50)

    res.status(200).json(results)
  } catch (err) {
    res.status(500).json({ error: 'Unable to search' })
  }
}
