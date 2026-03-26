const EditRequest = require('../models/EditRequest');
const EditLog     = require('../models/EditLog');
const Faculty     = require('../models/Faculty');
const Student     = require('../models/Student');
const User        = require('../models/User');

exports.createRequest = async (req, res) => {
    const { studentId, changedField, oldValue, newValue } = req.body;
    if (!studentId || !changedField || !newValue)
        return res.status(400).json({ success: false, message: 'Missing required fields.' });
    try {
        const faculty = await Faculty.findOne({ userId: req.user.id });
        if (!faculty) return res.status(404).json({ success: false, message: 'Faculty not found.' });

        const student = await Student.findOne({ _id: studentId, facultyAdvisor: faculty._id });
        if (!student) return res.status(403).json({ success: false, message: 'Student not under your advisory.' });

        await EditRequest.create({ facultyId: faculty._id, studentId, changedField, oldValue: oldValue || '', newValue });
        res.json({ success: true, message: 'Edit request submitted. Awaiting admin approval.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.getMyRequests = async (req, res) => {
    try {
        const faculty = await Faculty.findOne({ userId: req.user.id });
        if (!faculty) return res.status(404).json({ success: false, message: 'Faculty not found.' });

        const requests = await EditRequest.find({ facultyId: faculty._id })
            .populate('studentId', 'name registerNumber')
            .sort({ editTime: -1 });
        res.json({ success: true, requests });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.getAllRequests = async (req, res) => {
    try {
        const requests = await EditRequest.find()
            .populate('facultyId', 'name')
            .populate('studentId', 'name registerNumber')
            .sort({ editTime: -1 });
        res.json({ success: true, requests });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.approveRequest = async (req, res) => {
    try {
        const request = await EditRequest.findById(req.params.id)
            .populate('facultyId', 'name')
            .populate('studentId', 'name registerNumber');

        if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });
        if (request.status !== 'pending') return res.status(400).json({ success: false, message: 'Already processed.' });

        const allowed = ['name','department','email','phone','cgpa','year','section','registerNumber'];
        if (!allowed.includes(request.changedField))
            return res.status(400).json({ success: false, message: 'Invalid field.' });

        // Apply change
        const student = await Student.findById(request.studentId._id);
        student[request.changedField] = request.newValue;
        await student.save();

        // Sync User if needed
        if (request.changedField === 'name' || request.changedField === 'email') {
            await User.findByIdAndUpdate(student.userId, { [request.changedField]: request.newValue });
        }

        // Log it
        await EditLog.create({
            facultyName: request.facultyId.name,
            studentName: request.studentId.name,
            studentRegister: request.studentId.registerNumber,
            fieldChanged: request.changedField,
            oldValue: request.oldValue,
            newValue: request.newValue,
            approvedByAdmin: req.user.name,
            requestId: request._id,
        });

        request.status = 'approved';
        request.adminNote = req.body.adminNote || '';
        await request.save();

        res.json({ success: true, message: 'Request approved and student record updated.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.rejectRequest = async (req, res) => {
    try {
        const request = await EditRequest.findById(req.params.id);
        if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });
        if (request.status !== 'pending') return res.status(400).json({ success: false, message: 'Already processed.' });
        request.status = 'rejected';
        request.adminNote = req.body.adminNote || '';
        await request.save();
        res.json({ success: true, message: 'Request rejected.' });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};
