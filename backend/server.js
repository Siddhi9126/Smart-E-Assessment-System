
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const assessmentRoutes = require('./routes/assessmentRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Direct Test Route
app.get('/api/auth/test-direct', (req, res) => {
    res.send('Direct Route Working!');
});

// Simple Test Route
app.get('/test', (req, res) => {
    res.send('TEST ROUTE WORKING!');
});

// Authentication Routes
app.use('/api/auth', authRoutes);
console.log('Auth Router Mounted Successfully');

// User Routes
app.use('/api/users', userRoutes);

// Admin Routes
app.use('/api/admin', adminRoutes);
console.log('Admin Router Mounted Successfully');

// Assessment Routes
app.use('/api/assessments', assessmentRoutes);
console.log('Assessment Router Mounted Successfully');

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
