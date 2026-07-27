const db = require('../config/database');

exports.getTestimonials = async (req, res) => {
  try {
    const [testimonials] = await db.query('SELECT * FROM testimonials WHERE is_active = TRUE ORDER BY created_at DESC LIMIT 10');
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
