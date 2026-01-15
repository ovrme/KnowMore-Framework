import pool from '../../lib/db';

export default async function handler(req, res) {
    if (req.method === 'GET') {
        try {
            const [rows] = await pool.query('SELECT * FROM partners ORDER BY display_order ASC, created_at DESC');
            res.status(200).json(rows);
        } catch (error) {
            console.error('Database error:', error);
            res.status(500).json({ error: error.message });
        }
    }
    else if (req.method === 'POST') {
        try {
            const { name, logo_url, website, display_order } = req.body;

            const [result] = await pool.query(
                'INSERT INTO partners (name, logo_url, website, display_order) VALUES (?, ?, ?, ?)',
                [name, logo_url, website, display_order || 0]
            );

            res.status(201).json({
                id: result.insertId,
                message: 'Partner created successfully'
            });
        } catch (error) {
            console.error('Database error:', error);
            res.status(500).json({ error: error.message });
        }
    }
    else {
        res.status(405).json({ message: 'Method not allowed' });
    }
}