import mongoose from 'mongoose';

const culinaryExperienceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    venueKey: { type: String, required: true },
    tag: { type: String, required: true },
    description: { type: String, required: true },
    metaIcon: { type: String, required: true },
    metaText: { type: String, required: true },
    ctaLabel: { type: String, required: true },
    image: { type: String, required: true },
    imageAlt: { type: String, required: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const CulinaryExperience = mongoose.model('CulinaryExperience', culinaryExperienceSchema);
