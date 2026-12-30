import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
})

export const query = (text: string, params?: any[]): Promise<pg.QueryResult> => {
    return pool.query(text, params)
}

const testConnection = async () => {
    try {
        const client = await pool.connect()
        console.log('\x1b[34m[DB]\x1b[0m Connection successful.')
        client.release()
    } catch (err: any) {
        console.error('\x1b[31m[DB]\x1b[0m Connection error:', err.message)
    }
}

testConnection()

export default pool