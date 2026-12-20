
const mongoose = require('mongoose');

const studentDataSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    assessmentName: {
        type: String,
        required: true
    },

    assessmentStatus: {
        type: String,
        enum: ['Completed', 'Not Started', 'In Progress'],
        default: 'Not Started'
    },

    recordType: {
        type: String,
        default: 'historical'
    }

}, {
    timestamps: true
});

studentDataSchema.index(
    { email: 1, assessmentName: 1 },
    { unique: true }
);

module.exports = mongoose.model('StudentData', studentDataSchema);
