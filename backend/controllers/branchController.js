const db = require('../config/database');

exports.getBranches = async (req, res) => {
  try {
    const { city } = req.query;
    let query = 'SELECT * FROM branches WHERE is_active = TRUE';
    const params = [];
    if (city) { query += ' WHERE city = ?'; params.push(city); }
    query += ' ORDER BY name ASC';
    const [branches] = await db.query(query, params);
    res.json(branches);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getBranchById = async (req, res) => {
  try {
    const [branches] = await db.query('SELECT * FROM branches WHERE id = ?', [req.params.id]);
    if (branches.length === 0) return res.status(404).json({ message: 'Kantor tidak ditemukan' });
    res.json(branches[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
