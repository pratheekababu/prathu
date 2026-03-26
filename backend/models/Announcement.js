const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
    title:       { type: String, required: true, trim: true },
    message:     { type: String, required: true },
    createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    creatorName: { type: String, required: true },
    creatorRole: { type: String, enum: ['faculty', 'admin'], required: true },
    createdTime: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Announcement', announcementSchema);
