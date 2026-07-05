const Dashboard = require('../model/dashboardModel');

async function stats(req, res) {
  const data = await Dashboard.getDashboardStats();
  res.json(data);
}

module.exports = { stats };
