import pool from '../../lib/db';

export default async function handler(req, res) {
    const { id } = req.query;

    if (req.method === 'GET') {
        try {
            const [rows] = await pool.query('SELECT * FROM destinations WHERE id = ?', [id]);
            if (rows.length === 0) {
                return res.status(404).json({ message: 'Destination not found' });
            }
            res.status(200).json(rows[0]);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    else if (req.method === 'PUT') {
        try {
            const { title, description, image_url, category, location, is_featured, is_active, display_order } = req.body;

            await pool.query(
                `UPDATE destinations 
         SET title = ?, description = ?, image_url = ?, category = ?, location = ?, 
             is_featured = ?, is_active = ?, display_order = ?
         WHERE id = ?`,
                [title, description, image_url, category, location, is_featured, is_active, display_order, id]
            );

            res.status(200).json({ message: 'Destination updated successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    else if (req.method === 'DELETE') {
        try {
            await pool.query('DELETE FROM destinations WHERE id = ?', [id]);
            res.status(200).json({ message: 'Destination deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    else {
        res.status(405).json({ message: 'Method not allowed' });
    }
}