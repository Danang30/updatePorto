const { pool } = require('../config/db');

const safeUserFields = 'id, username, name, role, created_at, updated_at';

async function findByUsername(username) {
  const [rows] = await pool.execute(
    `SELECT id, username, password_hash, name, role, created_at, updated_at FROM users WHERE username = ? LIMIT 1`,
    [username]
  );
  return rows[0] || null;
}

async function findPublicById(id) {
  const [rows] = await pool.execute(`SELECT ${safeUserFields} FROM users WHERE id = ? LIMIT 1`, [id]);
  return rows[0] || null;
}

module.exports = { findByUsername, findPublicById };
