
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const assessmentRoutes = require('./routes/assessmentRoutes');
const sampleStudentRoutes = require('./routes/sampleStudentRoutes');
const studentDataRoutes = require('./routes/studentDataRoutes');
const submissionRoutes = require('./routes/submissionRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');

const app = express();

// CORS Configuration
const corsOptions = {
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204
};

app.use(cors(corsOptions));

app.use(express.json());

// Test Routes
app.get('/api/auth/test-direct', (req, res) => {
    res.send('Direct Route Working!');
});

app.get('/test', (req, res) => {
    res.send('TEST ROUTE WORKING!');
});

// Authentication Routes
app.use('/api/auth', authRoutes);

// User Routes
app.use('/api/users', userRoutes);

// Admin Routes
app.use('/api/admin', adminRoutes);

// Assessment Routes
app.use('/api/assessments', assessmentRoutes);

// Demo Student Routes
app.use('/api/demo-students', sampleStudentRoutes);

// Student Data Routes
app.use('/api/student-data', studentDataRoutes);

// Submission Routes
app.use('/api/submissions', submissionRoutes);

// Feedback Routes
app.use('/api/feedback', feedbackRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!');
    })
    .catch((error) => {
        console.log('MongoDB Connection Error:', error.message);
    });

// Home Route
app.get('/', (req, res) => {
    res.send('Smart E-Assessment Backend is Running!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
