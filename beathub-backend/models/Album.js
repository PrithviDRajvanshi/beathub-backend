const mongoose = require('mongoose');
const { Schema } = mongoose;

const albumSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  releaseYear: {
    type: Number,
    required: true
  },
  artist: {
    type: Schema.Types.ObjectId,
    ref: 'Artist',
    required: true
  },
  coverImage: String
});

module.exports = mongoose.model('Album', albumSchema);
