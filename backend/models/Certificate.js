const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    assessmentName: {
        type: String,
        required: true,
        trim: true
    },

    certificateNo: {
        type: String,
        required: true,
        unique: true
    },

    issueDate: {
        type: Date,
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Certificate', certificateSchema);