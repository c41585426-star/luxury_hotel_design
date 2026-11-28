import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['lake-view', 'garden-courtyard', 'royal-suites', 'plunge-pool'],
      required: true,
    },
    badge: { type: String, required: true },
    badgeIcon: { type: String, required: true },
    highlightBadge: { type: Boolean, default: false },
    price: { type: String, required: true },
    size: { type: String, required: true },
    rating: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    imageAlt: { type: String, required: true },
    features: [{ icon: String, label: String }],
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Room = mongoose.model('Room', roomSchema);
