const mongoose = require('mongoose');
const { Schema } = mongoose;

const playlistSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  songs: [{
    type: Schema.Types.ObjectId,
    ref: 'Song',
    required: true
  }],
  description: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Playlist', playlistSchema);
