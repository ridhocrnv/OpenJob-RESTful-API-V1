const pool = require('../database/pool');

class AuthenticationRepository {
    async addRefreshToken(token, userId, expiresAt) {
        const query = {
            text: 'INSERT INTO authentications (token, user_id, expires_at) VALUES($1, $2, $3)',
            values: [token, userId, expiresAt],
        };
        await pool.query(query);
    }

    async deleteRefreshToken(token) {
        const query = {
            text: 'DELETE FROM authentications WHERE token = $1',
            values: [token],
        };
        await pool.query(query);
    }

    async checkRefreshTokenExists(token) {
        const query = {
            text: 'SELECT * FROM authentications WHERE token = $1',
            values: [token],
        };
        const result = await pool.query(query);
        return result.rows.length > 0;
    }
}

module.exports = new AuthenticationRepository();