import { Router } from 'express'
import { db } from '../db/index.js'

const router = Router()

// GET /api/report/:runId - returns completed report
router.get('/:runId', (req, res) => {
  const { runId } = req.params

  const report = db
    .prepare('SELECT * FROM ai_reports WHERE run_id = ?')
    .get(runId)

  if (!report) {
    return res.status(404).json({ error: 'Report not found for this run' })
  }

  res.json(report)
})

export default router
