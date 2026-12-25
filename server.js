
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./database');
const tasks = require('./tasks');

const app = express();

app.use(cors({
    origin: ['http://localhost:4200', "https://frontend-pti2608.onrender.com"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/pti', tasks);

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found.'
    });
});

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
        console.log(`PTI Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error('MongoDB connection failed:', err);
    process.exit(1);
});
