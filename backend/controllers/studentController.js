const Student = require('../models/Student');
const EditLog  = require('../models/EditLog');
const User     = require('../models/User');

exports.getMyProfile = async (req, res) => {
    try {
        const student = await Student.findOne({ userId: req.user.id }).populate('facultyAdvisor', 'name department');
        if (!student) return res.status(404).json({ success: false, message: 'Student record not found.' });
        res.json({ success: true, student });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('facultyAdvisor', 'name department').sort({ name: 1 });
        res.json({ success: true, students });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).populate('facultyAdvisor', 'name department');
        if (!student) return res.status(404).json({ success: false, message: 'Student not found.' });
        res.json({ success: true, student });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.adminUpdateStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ success: false, message: 'Student not found.' });

        const allowed = ['name','department','email','phone','cgpa','year','section','registerNumber'];
        const logs = [];

        for (const field of allowed) {
            if (req.body[field] !== undefined && String(req.body[field]) !== String(student[field] ?? '')) {
                logs.push({
                    facultyName: 'Admin Direct Edit',
                    studentName: student.name,
                    studentRegister: student.registerNumber,
                    fieldChanged: field,
                    oldValue: String(student[field] ?? ''),
                    newValue: String(req.body[field]),
                    approvedByAdmin: req.user.name,
                });
                student[field] = req.body[field];
            }
        }

        await student.save();
        if (logs.length) await EditLog.insertMany(logs);

        // Sync name/email to User
        if (req.body.name || req.body.email) {
            const upd = {};
            if (req.body.name)  upd.name  = req.body.name;
            if (req.body.email) upd.email = req.body.email;
            await User.findByIdAndUpdate(student.userId, upd);
        }

        res.json({ success: true, message: 'Student updated.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};
