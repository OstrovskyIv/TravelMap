import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import './shared/db/index.js'
import authRoutes from './modules/auth/auth.routes.js'
import userRoutes from './modules/users/users.routes.js'
import mapRoutes from './modules/map/map.routes.js'
import economyRoutes from './modules/economy/economy.routes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5050

app.use(cors())
app.use(express.json())

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/map', mapRoutes)
app.use('/api/economy', economyRoutes)

app.get('/health', (_req, res) => {
    res.json({
        status: 'Operational',
        timestamp: new Date().toISOString()
    })
})

app.listen(PORT, () => {
    console.log(`\x1b[32m[SERVER]\x1b[0m Started on http://localhost:${PORT}`)
    console.log(`\x1b[34m[STATIC]\x1b[0m Uploads folder is: ${path.join(__dirname, '../uploads')}`)
})