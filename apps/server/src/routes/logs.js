import { Router } from 'express'
import { db } from '../db/index.js'

const router = Router()

// GET /api/logs/:runId - returns parsed logs (supports FR-8 filtering via query params)
router.get('/:runId', (req, res) => {
  const { runId } = req.params
  const { service, level } = req.query

  let query = 'SELECT * FROM parsed_logs WHERE run_id = ?'
  const params = [runId]

  if (service) {
    query += ' AND service = ?'
    params.push(service)
  }
  if (level) {
    query += ' AND level = ?'
    params.push(level)
  }
  query += ' ORDER BY timestamp ASC'

  const logs = db.prepare(query).all(...params)
  res.json(logs)
})

export default router
