const { pool } = require('../config/db');

function parseTechStack(row) {
  if (!row) return row;
  try {
    row.tech_stack = row.tech_stack ? JSON.parse(row.tech_stack) : [];
  } catch {
    row.tech_stack = [];
  }
  return row;
}

function normalizeTechStack(value) {
  if (Array.isArray(value)) return JSON.stringify(value.map((item) => String(item).trim()).filter(Boolean));
  if (typeof value === 'string') {
    return JSON.stringify(value.split(',').map((item) => item.trim()).filter(Boolean));
  }
  return JSON.stringify([]);
}

async function findPublished() {
  const [rows] = await pool.execute(
    `SELECT * FROM projects WHERE status = 'published' ORDER BY is_featured DESC, sort_order ASC, created_at DESC`
  );
  return rows.map(parseTechStack);
}

async function findAll() {
  const [rows] = await pool.execute(`SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC`);
  return rows.map(parseTechStack);
}

async function findById(id) {
  const [rows] = await pool.execute(`SELECT * FROM projects WHERE id = ? LIMIT 1`, [id]);
  return parseTechStack(rows[0] || null);
}

async function createProject(data) {
  const payload = normalizeProjectPayload(data);
  const [result] = await pool.execute(
    `INSERT INTO projects (title, slug, description, image_url, demo_url, github_url, tech_stack, status, is_featured, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      payload.title,
      payload.slug,
      payload.description,
      payload.image_url,
      payload.demo_url,
      payload.github_url,
      payload.tech_stack,
      payload.status,
      payload.is_featured,
      payload.sort_order,
    ]
  );
  return findById(result.insertId);
}

async function updateProject(id, data) {
  const existing = await findById(id);
  if (!existing) return null;

  const payload = normalizeProjectPayload({ ...existing, ...data });
  await pool.execute(
    `UPDATE projects
     SET title = ?, slug = ?, description = ?, image_url = ?, demo_url = ?, github_url = ?, tech_stack = ?, status = ?, is_featured = ?, sort_order = ?
     WHERE id = ?`,
    [
      payload.title,
      payload.slug,
      payload.description,
      payload.image_url,
      payload.demo_url,
      payload.github_url,
      payload.tech_stack,
      payload.status,
      payload.is_featured,
      payload.sort_order,
      id,
    ]
  );
  return findById(id);
}

async function deleteProject(id) {
  const [result] = await pool.execute(`DELETE FROM projects WHERE id = ?`, [id]);
  return result.affectedRows > 0;
}

function slugify(title) {
  return String(title || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeProjectPayload(data) {
  const title = String(data.title || '').trim();
  return {
    title,
    slug: String(data.slug || slugify(title)).trim(),
    description: String(data.description || '').trim(),
    image_url: data.image_url ? String(data.image_url).trim() : null,
    demo_url: data.demo_url ? String(data.demo_url).trim() : null,
    github_url: data.github_url ? String(data.github_url).trim() : null,
    tech_stack: normalizeTechStack(data.tech_stack),
    status: data.status === 'draft' ? 'draft' : 'published',
    is_featured: data.is_featured ? 1 : 0,
    sort_order: Number.isFinite(Number(data.sort_order)) ? Number(data.sort_order) : 0,
  };
}

module.exports = {
  findPublished,
  findAll,
  findById,
  createProject,
  updateProject,
  deleteProject,
};
