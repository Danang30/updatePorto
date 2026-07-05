const Message = require('../model/messageModel');

async function create(req, res) {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Nama, email, dan pesan wajib diisi.' });
  }

  const saved = await Message.createMessage(req.body);
  res.status(201).json({ message: 'Pesan berhasil dikirim.', data: saved });
}

async function adminList(req, res) {
  const messages = await Message.findAllMessages();
  res.json({ messages });
}

async function mark(req, res) {
  const allowed = ['unread', 'read', 'archived'];
  const status = allowed.includes(req.body.status) ? req.body.status : 'read';
  const message = await Message.markMessage(req.params.id, status);
  if (!message) return res.status(404).json({ message: 'Pesan tidak ditemukan.' });
  res.json({ message: 'Status pesan berhasil diperbarui.', data: message });
}

async function remove(req, res) {
  const deleted = await Message.deleteMessage(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Pesan tidak ditemukan.' });
  res.json({ message: 'Pesan berhasil dihapus.' });
}

module.exports = { create, adminList, mark, remove };
