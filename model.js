
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true
    },
    truckNum: {
        type: String,
        required: true,
        trim: true
    },
    driverName: {
        type: String,
        required: true,
        trim: true
    }
});

module.exports = mongoose.model('Task', taskSchema);
