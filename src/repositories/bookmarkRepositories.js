const pool = require('../database/pool');

class BookmarkRepository {
    async addBookmark({ user_id, job_id }) {
        const query = {
            text: `INSERT INTO bookmarks (user_id, job_id) 
             VALUES($1, $2) RETURNING id`,
            values: [user_id, job_id],
        };
        const result = await pool.query(query);
        return result.rows[0].id;
    }

    async getBookmarkById(id) {
        const query = {
            text: `
        SELECT b.*, 
               j.title as job_title,
               c.name as company_name
        FROM bookmarks b
        JOIN jobs j ON b.job_id = j.id
        LEFT JOIN companies c ON j.company_id = c.id
        WHERE b.id = $1`,
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async deleteBookmark(user_id, job_id) {
        const query = {
            text: `DELETE FROM bookmarks 
             WHERE user_id = $1 AND job_id = $2 
             RETURNING id`,
            values: [user_id, job_id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async getUserBookmarks(userId) {
        const query = {
            text: `
        SELECT b.*, 
               j.title, 
               j.description,
               c.name as company_name,
               cat.name as category_name
        FROM bookmarks b
        JOIN jobs j ON b.job_id = j.id
        LEFT JOIN companies c ON j.company_id = c.id
        LEFT JOIN categories cat ON j.category_id = cat.id
        WHERE b.user_id = $1
        ORDER BY b.created_at DESC`,
            values: [userId],
        };
        const result = await pool.query(query);
        return result.rows;
    }
}

module.exports = new BookmarkRepository();