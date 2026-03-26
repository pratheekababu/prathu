const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
    userId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    name:       { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    email:      { type: String, required: true, lowercase: true, trim: true },
    phone:      { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Faculty', facultySchema);
