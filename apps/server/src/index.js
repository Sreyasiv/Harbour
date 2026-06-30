import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import './db/index.js'
import analyzeRoute from './routes/analyze.js'
import reportRoute from './routes/report.js'
import logsRoute from './routes/logs.js'
import servicesRoute from './routes/services.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/analyze', analyzeRoute)
app.use('/api/report', reportRoute)
app.use('/api/logs', logsRoute)
app.use('/api/services', servicesRoute)

app.listen(PORT, () => {
  console.log(`[server] ObserveIQ API running on http://localhost:${PORT}`)
})
