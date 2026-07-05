const { verifyToken } = require('../utils/token');

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  const payload = verifyToken(token);

  if (!payload || payload.role !== 'admin') {
    return res.status(401).json({ message: 'Akses admin tidak valid atau sesi sudah berakhir.' });
  }

  req.admin = payload;
  next();
}

module.exports = { requireAdmin };
