import { Router } from 'express'
import { db } from '../db/index.js'

const router = Router()

// GET /api/services/:runId - returns detected services
router.get('/:runId', (req, res) => {
  const { runId } = req.params

  const services = db
    .prepare(
      'SELECT DISTINCT service FROM parsed_logs WHERE run_id = ?'
    )
    .all(runId)
    .map((row) => row.service)

  res.json({ runId, services })
})

export default router
