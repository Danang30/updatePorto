const crypto = require('crypto');

const PASSWORD_SECRET = process.env.PASSWORD_SECRET || 'portogue-secret';

function hashPassword(password) {
  return crypto
    .createHash('sha256')
    .update(`${password}${PASSWORD_SECRET}`)
    .digest('hex');
}

function verifyPassword(password, storedHash) {
  if (!password || !storedHash) return false;

  // Fallback untuk database lama yang masih menyimpan password mentah.
  // Setelah login berhasil, sebaiknya ganti password_hash di database.
  if (storedHash.length !== 64) {
    return password === storedHash;
  }

  return hashPassword(password) === storedHash;
}

module.exports = { hashPassword, verifyPassword };
