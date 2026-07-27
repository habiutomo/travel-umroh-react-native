const db = require('../config/database');

exports.getPackages = async (req, res) => {
  try {
    const { category, page = 1, limit = 10, search } = req.query;
    let query = `SELECT p.*, c.name as category_name FROM packages p JOIN categories c ON p.category_id = c.id WHERE p.status = 'active'`;
    const params = [];

    if (category) { query += ' AND c.slug = ?'; params.push(category); }
    if (search) { query += ' AND (p.name LIKE ? OR p.description LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }

    const offset = (page - 1) * limit;
    query += ` ORDER BY p.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [packages] = await db.query(query, params);
    const [countResult] = await db.query('SELECT COUNT(*) as total FROM packages WHERE status = "active"');

    res.json({ packages, total: countResult[0].total, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getPackageBySlug = async (req, res) => {
  try {
    const [packages] = await db.query(
      `SELECT p.*, c.name as category_name FROM packages p JOIN categories c ON p.category_id = c.id WHERE p.slug = ?`,
      [req.params.slug]
    );
    if (packages.length === 0) return res.status(404).json({ message: 'Paket tidak ditemukan' });

    const [dates] = await db.query('SELECT * FROM departure_dates WHERE package_id = ? ORDER BY departure_date ASC', [packages[0].id]);

    res.json({ ...packages[0], departure_dates: dates });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getFeaturedPackages = async (req, res) => {
  try {
    const [packages] = await db.query(
      `SELECT p.*, c.name as category_name FROM packages p JOIN categories c ON p.category_id = c.id WHERE p.is_featured = TRUE AND p.status = 'active' ORDER BY p.created_at DESC LIMIT 6`
    );
    res.json(packages);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
