const mongoose = require('mongoose');
const { Schema } = mongoose;

const songSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // in seconds
    required: true
  },
  album: {
    type: Schema.Types.ObjectId,
    ref: 'Album',
    required: true
  },
  artist: {
    type: Schema.Types.ObjectId,
    ref: 'Artist',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Song', songSchema);
