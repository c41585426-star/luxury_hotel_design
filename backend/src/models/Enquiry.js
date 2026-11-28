import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    source: {
      type: String,
      enum: ['experiences', 'overview'],
      default: 'experiences',
    },
    guestName: { type: String, required: [true, 'Guest name is required'], trim: true },
    contact: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    interest: { type: String, trim: true, default: 'General Stay' },
    preferredDate: { type: String, trim: true, default: '' },
    checkIn: { type: String, trim: true, default: '' },
    checkOut: { type: String, trim: true, default: '' },
    roomPreference: { type: String, trim: true, default: '' },
    notes: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['received', 'assigned', 'completed'],
      default: 'received',
    },
  },
  { timestamps: true }
);

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
