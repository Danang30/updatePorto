const { pool } = require('../config/db');

async function getDashboardStats() {
  const [[projectCount]] = await pool.execute(`SELECT COUNT(*) total FROM projects`);
  const [[publishedCount]] = await pool.execute(`SELECT COUNT(*) total FROM projects WHERE status = 'published'`);
  const [[messageCount]] = await pool.execute(`SELECT COUNT(*) total FROM messages`);
  const [[unreadCount]] = await pool.execute(`SELECT COUNT(*) total FROM messages WHERE status = 'unread'`);
  const [recentMessages] = await pool.execute(`SELECT * FROM messages ORDER BY created_at DESC LIMIT 5`);
  const [recentProjects] = await pool.execute(`SELECT id, title, status, updated_at FROM projects ORDER BY updated_at DESC LIMIT 5`);

  return {
    totalProjects: projectCount.total,
    publishedProjects: publishedCount.total,
    totalMessages: messageCount.total,
    unreadMessages: unreadCount.total,
    recentMessages,
    recentProjects,
  };
}

module.exports = { getDashboardStats };
