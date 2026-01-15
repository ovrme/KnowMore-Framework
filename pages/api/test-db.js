import pool from '../../lib/db';

export default async function handler(req, res) {
    try {
        // Test connection
        const connection = await pool.getConnection();
        await connection.query('SELECT 1');
        connection.release();

        res.status(200).json({
            success: true,
            message: '✅ Database connected successfully!',
            config: {
                host: process.env.DATABASE_HOST,
                port: process.env.DATABASE_PORT,
                user: process.env.DATABASE_USER,
                database: process.env.DATABASE_NAME
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: '❌ Database connection failed',
            hint: 'Check your .env.local file'
        });
    }
}