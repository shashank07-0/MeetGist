const mongoose = require('mongoose');

const slideSchema = new mongoose.Schema({
  imageData: { type: String, required: true }, // Base64 JPEG snapshot from HTML5 Canvas
  triggerKeyword: { type: String, default: 'Manual Capture' },
  timestamp: { type: String, required: true }
});

const meetingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  transcript: { type: String, default: '' },
  urgencyAlerts: [
    {
      keyword: String,
      snippet: String,
      timestamp: String
    }
  ],
  capturedSlides: [slideSchema],
  summary: { type: String, default: '' },
  keyPoints: [{ type: String }],
  actionItems: [{ type: String }],
  duration: { type: String, default: '00:00' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Meeting', meetingSchema);