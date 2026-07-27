const db = require('../config/database');

exports.getFaqs = async (req, res) => {
  try {
    const [faqs] = await db.query('SELECT * FROM faqs WHERE is_active = TRUE ORDER BY sort_order ASC');
    res.json(faqs);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
