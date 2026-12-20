
const mongoose = require('mongoose');

const sampleStudentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    mobile: {
        type: String,
        default: ''
    },

    recordType: {
        type: String,
        default: 'demo'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('SampleStudent', sampleStudentSchema);
