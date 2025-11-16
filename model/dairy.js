const mongoose = require('mongoose');

const dairy = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    date: {
        type: String,
        default: new Date().toLocaleDateString(['en-IN'])+" "+new Date().toLocaleTimeString(['en-IN']),
        required: true
    },
    highlight: {
        type: String,
        required: true
    },
    mainContnent: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Dairy', dairy);