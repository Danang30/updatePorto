const Project = require('../model/projectModel');

async function publicList(req, res) {
  const projects = await Project.findPublished();
  res.json({ projects });
}

async function adminList(req, res) {
  const projects = await Project.findAll();
  res.json({ projects });
}

async function create(req, res) {
  if (!req.body.title || !req.body.description) {
    return res.status(400).json({ message: 'Judul dan deskripsi proyek wajib diisi.' });
  }

  const project = await Project.createProject(req.body);
  res.status(201).json({ message: 'Proyek berhasil dibuat.', project });
}

async function update(req, res) {
  const project = await Project.updateProject(req.params.id, req.body);
  if (!project) return res.status(404).json({ message: 'Proyek tidak ditemukan.' });
  res.json({ message: 'Proyek berhasil diperbarui.', project });
}

async function remove(req, res) {
  const deleted = await Project.deleteProject(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Proyek tidak ditemukan.' });
  res.json({ message: 'Proyek berhasil dihapus.' });
}

module.exports = { publicList, adminList, create, update, remove };
