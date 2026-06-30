const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['buy', 'sell'],
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: [0, 'Quantity cannot be negative'],
  },
  priceAtTransaction: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative'],
  },
  totalValue: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  notes: {
    type: String,
    maxlength: 500,
  },
});

const PortfolioAssetSchema = new mongoose.Schema({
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
  coinImage: {
    type: String,
    default: '',
  },
  quantity: {
    type: Number,
    required: true,
    min: [0, 'Quantity cannot be negative'],
  },
  avgBuyPrice: {
    type: Number,
    required: true,
    min: [0, 'Average buy price cannot be negative'],
  },
  totalInvested: {
    type: Number,
    required: true,
    min: [0, 'Total invested cannot be negative'],
  },
  transactions: [TransactionSchema],
});

const PortfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    name: {
      type: String,
      default: 'My Portfolio',
      maxlength: 50,
    },
    assets: [PortfolioAssetSchema],
    totalInvested: {
      type: Number,
      default: 0,
    },
    currency: {
      type: String,
      default: 'USD',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Calculate total invested
PortfolioSchema.pre('save', function (next) {
  this.totalInvested = this.assets.reduce((acc, asset) => acc + asset.totalInvested, 0);
  next();
});

module.exports = mongoose.model('Portfolio', PortfolioSchema);
