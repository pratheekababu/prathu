const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    userId:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    name:           { type: String, required: true, trim: true },
    registerNumber: { type: String, required: true, unique: true, trim: true },
    department:     { type: String, required: true, trim: true },
    email:          { type: String, required: true, lowercase: true, trim: true },
    phone:          { type: String, default: '' },
    facultyAdvisor: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', default: null },
    cgpa:           { type: Number, default: null, min: 0, max: 10 },
    year:           { type: Number, default: null },
    section:        { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
