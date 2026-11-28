import express from 'express';
import { AppError } from '../middleware/errorHandler.js';
import { CulinaryExperience } from '../models/CulinaryExperience.js';
import { DiningVenue } from '../models/DiningVenue.js';
import { HotelContent } from '../models/HotelContent.js';
import { Room } from '../models/Room.js';

const router = express.Router();

router.get('/rooms', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'all') {
      filter.category = req.query.category;
    }
    const rooms = await Room.find(filter).sort({ sortOrder: 1 });
    res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/rooms/:id', async (req, res, next) => {
  try {
    const room = await Room.findOne({ id: req.params.id });
    if (!room) {
      return next(new AppError('Room or suite not found.', 404));
    }
    res.status(200).json({
      success: true,
      room,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/dining/venues', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'all') {
      filter.category = req.query.category;
    }
    const venues = await DiningVenue.find(filter).sort({ sortOrder: 1 });
    res.status(200).json({
      success: true,
      count: venues.length,
      venues,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/dining/experiences', async (_req, res, next) => {
  try {
    const experiences = await CulinaryExperience.find().sort({ sortOrder: 1 });
    res.status(200).json({
      success: true,
      count: experiences.length,
      experiences,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/hotel/overview', async (_req, res, next) => {
  try {
    const docs = await HotelContent.find();
    const content = {};
    for (const doc of docs) {
      content[doc.key] = doc.data;
    }
    res.status(200).json({
      success: true,
      content,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
