import mongoose from 'mongoose';

const diningReservationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    venue: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    partySize: { type: String, required: true, trim: true },
    seatingPreference: { type: String, default: 'lake', trim: true },
    guestName: { type: String, required: [true, 'Guest name or suite is required'], trim: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

export const DiningReservation = mongoose.model('DiningReservation', diningReservationSchema);
