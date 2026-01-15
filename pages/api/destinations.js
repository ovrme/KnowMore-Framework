import pool from '../../lib/db';

export default async function handler(req, res) {
    if (req.method === 'GET') {
        try {
            const [rows] = await pool.query('SELECT * FROM destinations ORDER BY display_order ASC, created_at DESC');
            res.status(200).json(rows);
        } catch (error) {
            console.error('Database error:', error);
            res.status(500).json({ error: error.message });
        }
    }
    else if (req.method === 'POST') {
        try {
            const { title, description, image_url, category, location, is_featured, display_order } = req.body;

            const [result] = await pool.query(
                'INSERT INTO destinations (title, description, image_url, category, location, is_featured, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [title, description, image_url, category, location, is_featured || false, display_order || 0]
            );

            res.status(201).json({
                id: result.insertId,
                message: 'Destination created successfully'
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