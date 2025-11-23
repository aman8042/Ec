const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/user_cred';

mongoose.connect(uri, { serverSelectionTimeoutMS: 60000 });

const db = mongoose.connection;
db.on('error', err => {
    console.error(' MongoDB connection failed:', err.message);
});
db.once('open', () => {
    console.log(' MongoDB connected');
});

module.exports = mongoose;
