import mongoose from 'mongoose';

const diningVenueSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    subtitle: { type: String, required: true },
    category: { type: String, enum: ['fine-dining', 'lounge'], required: true },
    badge: { type: String, required: true },
    badgeIcon: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    imageAlt: { type: String, required: true },
    specs: [{ icon: String, label: String, value: String }],
    drawerLabel: String,
    drawerItems: [{ name: String, tag: String, description: String }],
    footerNote: String,
    ctaLabel: String,
    inRoomNotice: {
      title: String,
      subtitle: String,
      badge: String,
    },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const DiningVenue = mongoose.model('DiningVenue', diningVenueSchema);
