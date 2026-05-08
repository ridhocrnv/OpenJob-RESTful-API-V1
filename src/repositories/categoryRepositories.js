const pool = require('../database/pool');

class CategoryRepository {
    async addCategory({ name }) {
    try {
        const query = {
            text: 'INSERT INTO categories (name) VALUES($1) RETURNING id',
            values: [name],
        };
        const result = await pool.query(query);
        return result.rows[0].id;
    } catch (err) {
        // Kalau sudah exist, return ID yang sudah ada
        if (err.code === '23505') {
            const existing = await pool.query(
                'SELECT id FROM categories WHERE name = $1',
                [name]
            );
            return existing.rows[0].id;
        }
        throw err;
    }
}

    async getAllCategories() {
        const query = 'SELECT * FROM categories ORDER BY created_at DESC';
        const result = await pool.query(query);
        return result.rows;
    }

    async getCategoryById(id) {
        const query = {
            text: 'SELECT id, name, created_at, updated_at FROM categories WHERE id = $1',
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async updateCategory(id, { name }) {
        const query = {
            text: `UPDATE categories 
             SET name = $1, updated_at = CURRENT_TIMESTAMP 
             WHERE id = $2 RETURNING id`,
            values: [name, id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async deleteCategory(id) {
        const query = {
            text: 'DELETE FROM categories WHERE id = $1 RETURNING id',
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }
}

module.exports = new CategoryRepository();