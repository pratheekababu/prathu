const mongoose = require('mongoose');

const editRequestSchema = new mongoose.Schema({
    facultyId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', required: true },
    studentId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    changedField: { type: String, required: true },
    oldValue:     { type: String, default: '' },
    newValue:     { type: String, required: true },
    editTime:     { type: Date, default: Date.now },
    status:       { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    adminNote:    { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('EditRequest', editRequestSchema);
