import pool from '../../lib/db';

export default async function handler(req, res) {
    if (req.method === 'GET') {
        try {
            const { section } = req.query;

            let query = 'SELECT * FROM site_content WHERE is_active = TRUE';
            let params = [];

            if (section) {
                query += ' AND section = ?';
                params.push(section);
            }

            const [rows] = await pool.query(query, params);

            if (section && rows.length > 0) {
                res.status(200).json(rows[0]);
            } else {
                res.status(200).json(rows);
            }
        } catch (error) {
            console.error('Database error:', error);
            res.status(500).json({ error: error.message });
        }
    }
    else if (req.method === 'POST') {
        try {
            const { section, title, subtitle, description, content_json, image_url, button_text, button_link } = req.body;

            const [result] = await pool.query(
                `INSERT INTO site_content (section, title, subtitle, description, content_json, image_url, button_text, button_link) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [section, title, subtitle, description, content_json, image_url, button_text, button_link]
            );

            res.status(201).json({
                id: result.insertId,
                message: 'Content created successfully'
            });
        } catch (error) {
            console.error('Database error:', error);
            res.status(500).json({ error: error.message });
        }
    }
    else if (req.method === 'PUT') {
        try {
            const { section, title, subtitle, description, content_json, image_url, button_text, button_link } = req.body;

            await pool.query(
                `UPDATE site_content 
         SET title = ?, subtitle = ?, description = ?, content_json = ?, 
             image_url = ?, button_text = ?, button_link = ?, updated_at = NOW()
         WHERE section = ?`,
                [title, subtitle, description, content_json, image_url, button_text, button_link, section]
            );

            res.status(200).json({ message: 'Content updated successfully' });
        } catch (error) {
            console.error('Database error:', error);
            res.status(500).json({ error: error.message });
        }
    }
    else {
        res.status(405).json({ message: 'Method not allowed' });
    }
}