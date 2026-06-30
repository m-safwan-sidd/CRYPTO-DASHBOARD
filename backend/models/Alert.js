const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    coinId: {
      type: String,
      required: [true, 'Coin ID is required'],
    },
    coinSymbol: {
      type: String,
      required: true,
      uppercase: true,
    },
    coinName: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['above', 'below'],
      required: true,
    },
    targetPrice: {
      type: Number,
      required: [true, 'Target price is required'],
      min: [0, 'Target price cannot be negative'],
    },
    currency: {
      type: String,
      default: 'USD',
    },
    isTriggered: {
      type: Boolean,
      default: false,
    },
    triggeredAt: {
      type: Date,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    notifyVia: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

// Index for faster queries
AlertSchema.index({ user: 1, coinId: 1 });
AlertSchema.index({ isActive: 1, isTriggered: 1 });

module.exports = mongoose.model('Alert', AlertSchema);
