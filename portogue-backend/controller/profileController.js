const Profile = require('../model/profileModel');

async function getProfile(req, res) {
  const profile = await Profile.getProfile();
  res.json({ profile });
}

async function updateProfile(req, res) {
  if (!req.body.name || !req.body.headline || !req.body.email) {
    return res.status(400).json({ message: 'Nama, headline, dan email wajib diisi.' });
  }

  const profile = await Profile.upsertProfile(req.body);
  res.json({ message: 'Profil berhasil diperbarui.', profile });
}

module.exports = { getProfile, updateProfile };
