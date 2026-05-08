const pool = require('../database/pool');

class CompanyRepository {
    async addCompany({ name, location, description }) {
        const query = {
            text: 'INSERT INTO companies (name, location, description) VALUES($1, $2, $3) RETURNING id',
            values: [name, location, description],
        };
        const result = await pool.query(query);
        return result.rows[0].id;
    }

    async getAllCompanies() {
        const query = 'SELECT * FROM companies ORDER BY created_at DESC';
        const result = await pool.query(query);
        return result.rows;
    }

    async getCompanyById(id) {
        const query = {
            text: 'SELECT * FROM companies WHERE id = $1',
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async updateCompany(id, { name, location, description }) {
        const query = {
            text: 'UPDATE companies SET name = $1, location = $2, description = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING id',
            values: [name, location, description, id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async deleteCompany(id) {
        const query = {
            text: 'DELETE FROM companies WHERE id = $1 RETURNING id',
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }
}

module.exports = new CompanyRepository();