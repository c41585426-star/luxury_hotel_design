import mongoose from 'mongoose';

const hotelContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const HotelContent = mongoose.model('HotelContent', hotelContentSchema);
