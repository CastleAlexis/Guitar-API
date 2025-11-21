const mongoose = require('mongoose');

const GuitaristSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  band: {
    type: String,
    required: true
  },
  genre: {
    type: String,
    required: true
  },
  active: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Guitarist', GuitaristSchema);
