// src/pages/api/search.ts
import type { NextApiRequest, NextApiResponse } from 'next'
import * as api from '../../lib/api-safe'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const q = String(req.query.q || '')
  if (!q) return res.status(200).json([])
  try {
    const list = await api.getSubstancesList()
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
    })
    res.status(200).json(results)
  } catch (err) {
    res.status(500).json({ error: 'Unable to search' })
  }
}
