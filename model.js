const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const taskSchema = new Schema({
    truckNum:{
        type:String,
        required:true
    },
    driverName: {
        type: String,
        required: true
    },
    id: {
        type: Number,
        required: true
    },
    date: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Task', taskSchema);