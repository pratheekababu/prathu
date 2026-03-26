const mongoose = require('mongoose');

const editLogSchema = new mongoose.Schema({
    facultyName:     { type: String, required: true },
    studentName:     { type: String, required: true },
    studentRegister: { type: String, required: true },
    fieldChanged:    { type: String, required: true },
    oldValue:        { type: String, default: '' },
    newValue:        { type: String, required: true },
    editedTime:      { type: Date, default: Date.now },
    approvedByAdmin: { type: String, required: true },
    requestId:       { type: mongoose.Schema.Types.ObjectId, ref: 'EditRequest', default: null },
}, { timestamps: true });

module.exports = mongoose.model('EditLog', editLogSchema);
