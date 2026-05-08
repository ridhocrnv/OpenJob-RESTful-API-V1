const pool = require('../database/pool');

class DocumentRepository {
    async addDocument({ user_id, filename, original_name, file_path, file_size, mime_type }) {
        const query = {
            text: `INSERT INTO documents (user_id, filename, original_name, file_path, file_size, mime_type)
                   VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
            values: [user_id, filename, original_name, file_path, file_size, mime_type],
        };
        const result = await pool.query(query);
        return result.rows[0].id;
    }

    async getDocumentById(id) {
        const query = {
            text: `SELECT * FROM documents WHERE id = $1`,
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async getDocumentsByUser(user_id) {
        const query = {
            text: `SELECT * FROM documents WHERE user_id = $1 ORDER BY created_at DESC`,
            values: [user_id],
        };
        const result = await pool.query(query);
        return result.rows;
    }

    async deleteDocument(id) {
        const query = {
            text: `DELETE FROM documents WHERE id = $1 RETURNING id`,
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }
}

module.exports = new DocumentRepository();