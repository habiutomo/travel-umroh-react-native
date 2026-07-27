const db = require('../config/database');

exports.getBanners = async (req, res) => {
  try {
    const [banners] = await db.query('SELECT * FROM banners WHERE is_active = TRUE ORDER BY sort_order ASC');
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
