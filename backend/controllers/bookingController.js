const db = require('../config/database');
const { v4: uuidv4 } = require('uuid');

exports.createBooking = async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const { package_id, departure_date_id, num_participants, participants, notes, referral_code } = req.body;

    const [pkg] = await connection.query('SELECT * FROM packages WHERE id = ?', [package_id]);
    if (pkg.length === 0) return res.status(404).json({ message: 'Paket tidak ditemukan' });

    const [date] = await connection.query('SELECT * FROM departure_dates WHERE id = ? AND package_id = ?', [departure_date_id, package_id]);
    if (date.length === 0) return res.status(404).json({ message: 'Jadwal keberangkatan tidak ditemukan' });
    if (date[0].available_slots < num_participants) return res.status(400).json({ message: 'Slot tidak mencukupi' });

    const bookingCode = 'UMR' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 3).toUpperCase();
    const totalPrice = pkg[0].discount_price ? pkg[0].discount_price * num_participants : pkg[0].price * num_participants;

    const [booking] = await connection.query(
      'INSERT INTO bookings (booking_code, user_id, package_id, departure_date_id, num_participants, total_price, notes, referral_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [bookingCode, req.user.id, package_id, departure_date_id, num_participants, totalPrice, notes, referral_code]
    );

    for (const p of participants) {
      await connection.query(
        'INSERT INTO booking_participants (booking_id, full_name, passport_number, passport_expiry, date_of_birth, gender, phone, is_mahrom, mahrom_relation) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [booking.insertId, p.full_name, p.passport_number, p.passport_expiry, p.date_of_birth, p.gender, p.phone, p.is_mahrom || false, p.mahrom_relation]
      );
    }

    await connection.query('UPDATE departure_dates SET available_slots = available_slots - ?, booked_slots = booked_slots + ? WHERE id = ?', [num_participants, num_participants, departure_date_id]);

    await connection.commit();
    res.status(201).json({ message: 'Booking berhasil', booking_code: bookingCode, booking_id: booking.insertId, total_price: totalPrice });
  } catch (err) {
    await connection.rollback();
    res.status(500).json({ message: 'Server error', error: err.message });
  } finally {
    connection.release();
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const [bookings] = await db.query(
      `SELECT b.*, p.name as package_name, p.image as package_image, dd.departure_date, dd.return_date
       FROM bookings b JOIN packages p ON b.package_id = p.id JOIN departure_dates dd ON b.departure_date_id = dd.id
       WHERE b.user_id = ? ORDER BY b.created_at DESC`, [req.user.id]
    );
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getBookingDetail = async (req, res) => {
  try {
    const [bookings] = await db.query(
      `SELECT b.*, p.name as package_name, p.image as package_image, p.duration_days, p.duration_nights,
       p.hotel_makkah, p.hotel_madinah, p.airline, dd.departure_date, dd.return_date
       FROM bookings b JOIN packages p ON b.package_id = p.id JOIN departure_dates dd ON b.departure_date_id = dd.id
       WHERE b.id = ? AND b.user_id = ?`, [req.params.id, req.user.id]
    );
    if (bookings.length === 0) return res.status(404).json({ message: 'Booking tidak ditemukan' });

    const [participants] = await db.query('SELECT * FROM booking_participants WHERE booking_id = ?', [req.params.id]);
    res.json({ ...bookings[0], participants });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
