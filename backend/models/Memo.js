const mongoose = require('mongoose');

const memoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String },
  createdAt: { type: Date, default: Date.now },
  pinned: { type: Boolean, default: false }
});

module.exports = mongoose.model('Memo', memoSchema);
