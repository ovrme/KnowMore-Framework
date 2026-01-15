import pool from '../../lib/db';

export default async function handler(req, res) {
    const { section } = req.query;

    if (req.method === 'GET') {
        try {
            const [rows] = await pool.query(
                'SELECT * FROM site_content WHERE section = ? AND is_active = TRUE',
                [section]
            );

            if (rows.length === 0) {
                return res.status(404).json({ message: 'Content not found' });
            }

            res.status(200).json(rows[0]);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    else if (req.method === 'PUT') {
        try {
            const { title, subtitle, description, content_json, image_url, button_text, button_link } = req.body;

            await pool.query(
                `UPDATE site_content 
         SET title = ?, subtitle = ?, description = ?, content_json = ?, 
             image_url = ?, button_text = ?, button_link = ?, updated_at = NOW()
         WHERE section = ?`,
                [title, subtitle, description, content_json, image_url, button_text, button_link, section]
            );

            res.status(200).json({ message: 'Content updated successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    else {
        res.status(405).json({ message: 'Method not allowed' });
    }
}