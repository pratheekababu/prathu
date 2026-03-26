const Faculty = require('../models/Faculty');
const Student = require('../models/Student');
const User    = require('../models/User');

exports.getMyProfile = async (req, res) => {
    try {
        const faculty = await Faculty.findOne({ userId: req.user.id });
        if (!faculty) return res.status(404).json({ success: false, message: 'Faculty not found.' });
        res.json({ success: true, faculty });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.getMyStudents = async (req, res) => {
    try {
        const faculty = await Faculty.findOne({ userId: req.user.id });
        if (!faculty) return res.status(404).json({ success: false, message: 'Faculty not found.' });
        const students = await Student.find({ facultyAdvisor: faculty._id }).sort({ name: 1 });
        res.json({ success: true, students });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.getAllFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.find().sort({ name: 1 });
        res.json({ success: true, faculty });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.adminUpdateFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findById(req.params.id);
        if (!faculty) return res.status(404).json({ success: false, message: 'Faculty not found.' });

        const { name, department, email, phone } = req.body;
        if (name)       faculty.name       = name;
        if (department) faculty.department = department;
        if (email)      faculty.email      = email;
        if (phone)      faculty.phone      = phone;
        await faculty.save();

        if (name || email) {
            const upd = {};
            if (name)  upd.name  = name;
            if (email) upd.email = email;
            await User.findByIdAndUpdate(faculty.userId, upd);
        }

        res.json({ success: true, message: 'Faculty updated.' });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};
