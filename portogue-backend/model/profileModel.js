const { pool } = require('../config/db');

async function getProfile() {
  const [rows] = await pool.execute(`SELECT * FROM profile ORDER BY id ASC LIMIT 1`);
  return rows[0] || null;
}

async function upsertProfile(data) {
  const existing = await getProfile();
  const payload = normalizeProfile(data);

  if (!existing) {
    const [result] = await pool.execute(
      `INSERT INTO profile (name, headline, summary, email, phone, location, avatar_url, cv_url, github_url, linkedin_url, instagram_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [payload.name, payload.headline, payload.summary, payload.email, payload.phone, payload.location, payload.avatar_url, payload.cv_url, payload.github_url, payload.linkedin_url, payload.instagram_url]
    );
    const [rows] = await pool.execute(`SELECT * FROM profile WHERE id = ? LIMIT 1`, [result.insertId]);
    return rows[0];
  }

  await pool.execute(
    `UPDATE profile
     SET name = ?, headline = ?, summary = ?, email = ?, phone = ?, location = ?, avatar_url = ?, cv_url = ?, github_url = ?, linkedin_url = ?, instagram_url = ?
     WHERE id = ?`,
    [payload.name, payload.headline, payload.summary, payload.email, payload.phone, payload.location, payload.avatar_url, payload.cv_url, payload.github_url, payload.linkedin_url, payload.instagram_url, existing.id]
  );

  return getProfile();
}

function normalizeProfile(data) {
  return {
    name: String(data.name || '').trim(),
    headline: String(data.headline || '').trim(),
    summary: String(data.summary || '').trim(),
    email: String(data.email || '').trim(),
    phone: data.phone ? String(data.phone).trim() : null,
    location: data.location ? String(data.location).trim() : null,
    avatar_url: data.avatar_url ? String(data.avatar_url).trim() : null,
    cv_url: data.cv_url ? String(data.cv_url).trim() : null,
    github_url: data.github_url ? String(data.github_url).trim() : null,
    linkedin_url: data.linkedin_url ? String(data.linkedin_url).trim() : null,
    instagram_url: data.instagram_url ? String(data.instagram_url).trim() : null,
  };
}

module.exports = { getProfile, upsertProfile };
