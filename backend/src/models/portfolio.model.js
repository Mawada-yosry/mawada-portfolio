import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
  content: { type: mongoose.Schema.Types.Mixed, required: true },
  contentVersion: { type: Number, default: 1 }
}, { timestamps: true, minimize: false });

export const Portfolio = mongoose.model('Portfolio', portfolioSchema);
