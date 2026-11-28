import express from 'express';
import { z } from 'zod';
import { optionalAuth, protect } from '../middleware/auth.js';
import { AppError } from '../middleware/errorHandler.js';
import { validateBody } from '../middleware/validate.js';
import { Booking } from '../models/Booking.js';
import { DiningReservation } from '../models/DiningReservation.js';
import { Enquiry } from '../models/Enquiry.js';

const router = express.Router();

const bookingSchema = z.object({
  title: z.string().trim().min(2).max(160),
  subtitle: z.string().trim().max(240).optional().default(''),
  rate: z.string().trim().max(60).optional().default(''),
  guestName: z.string().trim().min(2, 'Guest name is required').max(120),
  contact: z.string().trim().min(3, 'Contact email or phone is required').max(120),
  checkIn: z.string().trim().min(4, 'Check-in date is required').max(40),
  checkOut: z.string().trim().min(4, 'Check-out date is required').max(40),
  guests: z.string().trim().max(60).optional().default('2 Adults'),
});

const diningReservationSchema = z.object({
  venue: z.string().trim().min(2).max(120),
  date: z.string().trim().min(4).max(40),
  time: z.string().trim().min(2).max(40),
  partySize: z.string().trim().min(1).max(40),
  seatingPreference: z.string().trim().max(60).optional().default('lake'),
  guestName: z.string().trim().min(2, 'Guest name or suite is required').max(120),
});

const enquirySchema = z.object({
  source: z.enum(['experiences', 'overview']).optional().default('experiences'),
  guestName: z.string().trim().min(2, 'Guest name is required').max(120),
  contact: z.string().trim().max(120).optional().default(''),
  email: z.string().trim().max(120).optional().default(''),
  phone: z.string().trim().max(40).optional().default(''),
  interest: z.string().trim().max(120).optional().default('General Stay'),
  preferredDate: z.string().trim().max(40).optional().default(''),
  checkIn: z.string().trim().max(40).optional().default(''),
  checkOut: z.string().trim().max(40).optional().default(''),
  roomPreference: z.string().trim().max(160).optional().default(''),
  notes: z.string().trim().max(1000).optional().default(''),
});

router.post('/bookings', optionalAuth, validateBody(bookingSchema), async (req, res, next) => {
  try {
    const booking = await Booking.create({
      ...req.body,
      user: req.user?._id || null,
    });
    res.status(201).json({
      success: true,
      booking,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/bookings', protect, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/bookings/:id', protect, async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return next(new AppError('Booking not found.', 404));
    }
    if (!booking.user || (!booking.user.equals(req.user._id) && req.user.role !== 'concierge')) {
      return next(new AppError('You are not authorized to cancel this booking.', 403));
    }
    await booking.deleteOne();
    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully.',
    });
  } catch (err) {
    next(err);
  }
});

router.post(
  '/dining/reservations',
  optionalAuth,
  validateBody(diningReservationSchema),
  async (req, res, next) => {
    try {
      const reservation = await DiningReservation.create({
        ...req.body,
        user: req.user?._id || null,
      });
      res.status(201).json({
        success: true,
        reservation,
      });
    } catch (err) {
      next(err);
    }
  }
);

router.get('/dining/reservations', protect, async (req, res, next) => {
  try {
    const reservations = await DiningReservation.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json({
      success: true,
      count: reservations.length,
      reservations,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/enquiries', optionalAuth, validateBody(enquirySchema), async (req, res, next) => {
  try {
    const enquiry = await Enquiry.create({
      ...req.body,
      user: req.user?._id || null,
    });
    res.status(201).json({
      success: true,
      enquiry,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/enquiries', protect, async (req, res, next) => {
  try {
    const enquiries = await Enquiry.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: enquiries.length,
      enquiries,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
