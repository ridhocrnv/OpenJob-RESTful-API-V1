const pool = require("../database/pool");

class JobRepository {
    async addJob({ title, company_id, category_id, job_type, location, description, salary, requirements, experience_level }) {
        try {
            const query = {
                text: `INSERT INTO jobs (title, company_id, category_id, job_type, location, description, salary, requirements, experience_level) 
                   VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
                values: [title, company_id, category_id, job_type, location, description, salary, requirements, experience_level],
            };
            const result = await pool.query(query);
            return result.rows[0].id;
        } catch (err) {
            if (err.code === '23505') {
                const existing = await pool.query(
                    'SELECT id FROM jobs WHERE title = $1 AND company_id = $2',
                    [title, company_id]
                );
                if (existing.rows[0]) return existing.rows[0].id;
            }
            throw err;
        }
    }


    async getAllJobs(title, companyName) {
    let queryText = `
      SELECT j.*, 
             c.name as company_name, 
             cat.name as category_name 
      FROM jobs j
      LEFT JOIN companies c ON j.company_id = c.id
      LEFT JOIN categories cat ON j.category_id = cat.id
    `;

    const values = [];
    const conditions = [];

    if (title) {
        conditions.push(`j.title ILIKE $${values.length + 1}`);
        values.push(`%${title}%`);
    }
    if (companyName) {
        conditions.push(`c.name ILIKE $${values.length + 1}`);
        values.push(`%${companyName}%`);
    }

    if (conditions.length > 0) {
        queryText += " WHERE " + conditions.join(" AND ");
    }

    queryText += " ORDER BY j.created_at DESC";

    const result = await pool.query(queryText, values);
    return result.rows;
}

    async getJobById(id) {
    const query = {
        text: `
        SELECT j.*, c.name as company_name, cat.name as category_name 
        FROM jobs j
        LEFT JOIN companies c ON j.company_id = c.id
        LEFT JOIN categories cat ON j.category_id = cat.id
        WHERE j.id = $1`,
        values: [id],
    };
    const result = await pool.query(query);
    return result.rows[0];
}

    async getJobsByCompany(companyId) {
    const query = {
        text: `SELECT * FROM jobs WHERE company_id = $1 ORDER BY created_at DESC`,
        values: [companyId],
    };
    const result = await pool.query(query);
    return result.rows;
}

    async getJobsByCategory(categoryId) {
    const query = {
        text: `SELECT * FROM jobs WHERE category_id = $1 ORDER BY created_at DESC`,
        values: [categoryId],
    };
    const result = await pool.query(query);
    return result.rows;
}

    async updateJob(id, payload) {
    const { title, job_type, location, description, salary, requirements, experience_level } = payload;
    const query = {
        text: `UPDATE jobs 
               SET title = COALESCE($1, title), 
                   job_type = COALESCE($2, job_type), 
                   location = COALESCE($3, location), 
                   description = COALESCE($4, description), 
                   salary = COALESCE($5, salary), 
                   requirements = COALESCE($6, requirements), 
                   experience_level = COALESCE($7, experience_level),
                   updated_at = CURRENT_TIMESTAMP 
               WHERE id = $8 RETURNING id`,
        values: [title, job_type, location, description, salary, requirements, experience_level, id],
    };
    const result = await pool.query(query);
    return result.rows[0];
}


    async deleteJob(id) {
    const query = {
        text: "DELETE FROM jobs WHERE id = $1 RETURNING id",
        values: [id],
    };
    const result = await pool.query(query);
    return result.rows[0];
}
}

module.exports = new JobRepository();
