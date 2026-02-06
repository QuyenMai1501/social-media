const mongoose = require('mongoose');

const mongoURI = 'mongodb://localhost:27017/social_media_db';

const connectDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.log('MongoDB connection error:', err);
        process.exit();
    }
}

module.exports = connectDB;
