
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require("./database");

const app = express();
const tasks = require("./tasks");


app.use(cors({
  origin: ['http://localhost:4200', "https://frontend-pti2608.onrender.com"]
  
}));

app.use(express.urlencoded({ extended:false }));
app.use(express.json());

app.use('/pti', tasks);

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Start server
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    console.log("Connect to MongoDB")
    app.listen(PORT, () => {
        console.log(`PTI Server running on port ${PORT}`);
    });
});
