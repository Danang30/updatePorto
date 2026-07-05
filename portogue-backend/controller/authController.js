const User = require('../model/userModel');
const { verifyPassword } = require('../utils/password');
const { createToken } = require('../utils/token');

async function login(req, res) {
  const username = String(req.body.user || req.body.username || '').trim();
  const password = String(req.body.password || '');

  if (!username || !password) {
    return res.status(400).json({ message: 'Username dan password wajib diisi.' });
  }

  const user = await User.findByUsername(username);
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan.' });

  const isValid = verifyPassword(password, user.password_hash);
  if (!isValid) return res.status(401).json({ message: 'Password salah.' });

  const token = createToken({ id: user.id, username: user.username, name: user.name, role: user.role });

  return res.status(200).json({
    message: 'Login berhasil.',
    token,
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
  });
}

async function me(req, res) {
  const user = await User.findPublicById(req.admin.id);
  return res.json({ user });
}

module.exports = { login, me };
