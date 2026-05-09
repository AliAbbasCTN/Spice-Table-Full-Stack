const mongoose = require('mongoose');

const testItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    value: { type: String }
});

module.exports = mongoose.model('TestItem', testItemSchema);
