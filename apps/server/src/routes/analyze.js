import { Router } from 'express'
import { db } from '../db/index.js'

const router = Router()

// POST /api/analyze - starts project analysis (FR-1, FR-5)
router.post('/', (req, res) => {
  const { projectPath } = req.body

  if (!projectPath) {
    return res.status(400).json({ error: 'projectPath is required' })
  }

  // TODO: trigger Project Scanner -> Log Collector -> Log Parser ->
  // Chunk Generator -> Claude API -> Report Generator pipeline (see LLD section 6)
  const stmt = db.prepare(
    'INSERT INTO analysis_runs (status, started_at) VALUES (?, ?)'
  )
  const result = stmt.run('pending', new Date().toISOString())

  res.status(202).json({
    runId: result.lastInsertRowid,
    status: 'pending',
    message: 'Analysis started',
  })
})

export default router
