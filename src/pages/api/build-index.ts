// src/pages/api/build-index.ts
import type { NextApiRequest, NextApiResponse } from 'next'
import api from '../../lib/api-safe'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const force = req.query.force === '1' || req.method === 'POST'
    const index = await api.buildSearchIndex(force as boolean)
    res.status(200).json({ ok: true, count: index.length })
  } catch (err:any) {
    res.status(500).json({ ok: false, error: String(err.message || err) })
  }
}
