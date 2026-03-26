// editLogController.js
const EditLog = require('../models/EditLog');

exports.getAll = async (req, res) => {
    try {
        const logs = await EditLog.find().sort({ editedTime: -1 });
        res.json({ success: true, logs });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};
