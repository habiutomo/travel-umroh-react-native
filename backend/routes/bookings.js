const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getBookingDetail } = require('../controllers/bookingController');
const { auth } = require('../middleware/auth');

router.post('/', auth, createBooking);
router.get('/', auth, getMyBookings);
router.get('/:id', auth, getBookingDetail);

module.exports = router;
