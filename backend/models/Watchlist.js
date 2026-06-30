const mongoose = require('mongoose');

const WatchlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    coins: [
      {
        coinId: { type: String, required: true },
        coinSymbol: { type: String, required: true, uppercase: true },
        coinName: { type: String, required: true },
        coinImage: { type: String, default: '' },
        addedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// Max 100 coins per watchlist
WatchlistSchema.pre('save', function (next) {
  if (this.coins.length > 100) {
    return next(new Error('Watchlist cannot contain more than 100 coins'));
  }
  next();
});

module.exports = mongoose.model('Watchlist', WatchlistSchema);
