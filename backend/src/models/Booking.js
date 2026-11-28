import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true, default: '' },
    rate: { type: String, trim: true, default: '' },
    guestName: { type: String, required: [true, 'Guest name is required'], trim: true },
    contact: { type: String, required: [true, 'Contact email or phone is required'], trim: true },
    checkIn: { type: String, required: true, trim: true },
    checkOut: { type: String, required: true, trim: true },
    guests: { type: String, default: '2 Adults', trim: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

export const Booking = mongoose.model('Booking', bookingSchema);
