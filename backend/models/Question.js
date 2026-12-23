
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    assessmentName: {
      type: String,
      required: true,
      trim: true
    },
    subject: {
      type: String,
      required: true
    },
    question: {
      type: String,
      required: true
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: function (value) {
          return value.length === 4;
        },
        message: 'Exactly 4 options are required'
      }
    },
    answer: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
