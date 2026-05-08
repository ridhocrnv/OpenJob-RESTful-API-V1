const pool = require('../database/pool');
const bcrypt = require('bcrypt');

class UserRepository {
    async addUser({ name, email, password, role = 'user' }) {
        try {
            const hashedPassword = await bcrypt.hash(password, 10);

            const query = {
                text: `INSERT INTO users (name, email, password, role) 
             VALUES($1, $2, $3, $4) RETURNING id`,
                values: [name, email, hashedPassword, role],
            };

            const result = await pool.query(query);
            return result.rows[0].id;

        } catch (error) {
            // Jika email sudah ada (unique violation)
            if (error.code === '23505') {
                // Cek apakah user dengan email ini sudah ada
                const existingUser = await this.getUserByEmail(email);
                if (existingUser) {
                    return existingUser.id;   // Return ID user yang sudah ada
                }
            }
            throw error;
        }
    }

    async getUserByEmail(email) {
        const query = {
            text: 'SELECT * FROM users WHERE email = $1',
            values: [email],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async getUserById(id) {
        const query = {
            text: 'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
            values: [id],
        };
        const result = await pool.query(query);
        return result.rows[0];
    }

    async verifyUserCredential(email, password) {
        const user = await this.getUserByEmail(email);
        if (!user) throw { status: 401, message: 'Invalid credentials' };

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) throw { status: 401, message: 'Invalid credentials' };

        return user;
    }
}

module.exports = new UserRepository();