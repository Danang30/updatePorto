const { pool } = require('../config/db');

async function createMessage(data) {
  const payload = {
    name: String(data.name || '').trim(),
    email: String(data.email || '').trim(),
    subject: String(data.subject || 'Pesan dari portfolio').trim(),
    message: String(data.message || '').trim(),
  };

  const [result] = await pool.execute(
    `INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)`,
    [payload.name, payload.email, payload.subject, payload.message]
  );

  const [rows] = await pool.execute(`SELECT * FROM messages WHERE id = ?`, [result.insertId]);
  return rows[0];
}

async function findAllMessages() {
  const [rows] = await pool.execute(`SELECT * FROM messages ORDER BY created_at DESC`);
  return rows;
}

async function markMessage(id, status) {
  await pool.execute(`UPDATE messages SET status = ? WHERE id = ?`, [status, id]);
  const [rows] = await pool.execute(`SELECT * FROM messages WHERE id = ?`, [id]);
  return rows[0] || null;
}

async function deleteMessage(id) {
  const [result] = await pool.execute(`DELETE FROM messages WHERE id = ?`, [id]);
  return result.affectedRows > 0;
}

module.exports = { createMessage, findAllMessages, markMessage, deleteMessage };
