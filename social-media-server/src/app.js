const express = require('express');
const cors = require('cors');
const connectDB = require('./configs/db/mongo');
const router = require('./routes');


const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/v1', router);

// Connect to MongoDB
connectDB();

module.exports = app
