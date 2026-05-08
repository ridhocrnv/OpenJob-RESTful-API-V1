const pool = require('../database/pool');

class ApplicationRepository {
    async addApplication({ user_id, job_id, status = 'pending' }) {
        try {
            const query = {
                text: `INSERT INTO applications (user_id, job_id, status) 
                       VALUES($1, $2, $3) RETURNING id`,
                values: [user_id, job_id, status],
            };
            const result = await pool.query(query);
            return result.rows[0].id;
        } catch (err) {
            // Kalau sudah exist, return ID yang ada
            if (err.code === '23505') {
                const existing = await pool.query(
                    'SELECT id FROM applications WHERE user_id = $1 AND job_id = $2',
                    [user_id, job_id]
                );
                if (existing.rows[0]) return existing.rows[0].id;
            }
            throw err;
        }
    }

    async getAllApplications() {
        const query = `
            SELECT a.*, 
                   u.name as applicant_name, 
                   j.title as job_title,
                   c.name as company_name
            FROM applications a
            JOIN users u ON a.user_id = u.id
            JOIN jobs j ON a.job_id = j.id
            LEFT JOIN companies c ON j.company_id = c.id
            ORDER BY a.created_at DESC`;
        const result = await pool.query(query);
        return result.rows;
    }

    async getApplicationById(id) {
        const query = {
            text: `
                SELECT a.*, 
                       u.name as applicant_name, 
                       j.title as job_title,
                       c.name as company_name
                FROM applications a
                JOIN users u ON a.user_id = u.id
                JOIN jobs j ON a.job_id = j.id
                LEFT JOIN companies c ON j.company_id = c.id
                WHERE a.id = $1`,
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async getApplicationsByUser(userId) {
        const query = {
            text: `
                SELECT a.*, 
                       j.title as job_title,
                       c.name as company_name,
                       cat.name as category_name
                FROM applications a
                JOIN jobs j ON a.job_id = j.id
                LEFT JOIN companies c ON j.company_id = c.id
                LEFT JOIN categories cat ON j.category_id = cat.id
                WHERE a.user_id = $1
                ORDER BY a.created_at DESC`,
            values: [userId],
        };
        const result = await pool.query(query);
        return result.rows;
    }

    async getApplicationsByJob(jobId) {
        const query = {
            text: `
                SELECT a.*, 
                       u.name as applicant_name
                FROM applications a
                JOIN users u ON a.user_id = u.id
                WHERE a.job_id = $1
                ORDER BY a.created_at DESC`,
            values: [jobId],
        };
        const result = await pool.query(query);
        return result.rows;
    }

    async updateApplicationStatus(id, status) {
        const query = {
            text: `UPDATE applications 
                   SET status = $1, updated_at = CURRENT_TIMESTAMP 
                   WHERE id = $2 RETURNING id`,
            values: [status, id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async deleteApplication(id) {
        const query = {
            text: 'DELETE FROM applications WHERE id = $1 RETURNING id',
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }
}

module.exports = new ApplicationRepository();