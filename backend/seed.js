// seed.js — Run once to populate demo data
// Usage: node seed.js

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const User         = require('./models/User');
const Faculty      = require('./models/Faculty');
const Student      = require('./models/Student');
const Announcement = require('./models/Announcement');

async function seed() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🌿 Connected to MongoDB');

    // Clear all collections
    await Promise.all([
        User.deleteMany({}),
        Faculty.deleteMany({}),
        Student.deleteMany({}),
        Announcement.deleteMany({}),
    ]);
    console.log('🧹 Cleared existing data');

    // ── Users ──────────────────────────────────────
    const adminPwd   = await bcrypt.hash('admin123',   10);
    const facultyPwd = await bcrypt.hash('faculty123', 10);
    const studentPwd = await bcrypt.hash('student123', 10);

    const [adminUser, f1User, f2User, s1User, s2User, s3User, s4User] = await User.insertMany([
        { name: 'Dr. Admin Kumar',  email: 'admin@college.edu',  password: adminPwd,   role: 'admin'   },
        { name: 'Dr. Ramesh Babu', email: 'ramesh@college.edu', password: facultyPwd, role: 'faculty' },
        { name: 'Dr. Priya Sharma',email: 'priya@college.edu',  password: facultyPwd, role: 'faculty' },
        { name: 'Arjun Krishnan',  email: 'arjun@student.edu',  password: studentPwd, role: 'student' },
        { name: 'Meena Sundaram',  email: 'meena@student.edu',  password: studentPwd, role: 'student' },
        { name: 'Vikram Raja',     email: 'vikram@student.edu', password: studentPwd, role: 'student' },
        { name: 'Divya Lakshmi',   email: 'divya@student.edu',  password: studentPwd, role: 'student' },
    ]);
    console.log('👤 Users created');

    // ── Faculty ────────────────────────────────────
    const [fac1, fac2] = await Faculty.insertMany([
        { userId: f1User._id, name: 'Dr. Ramesh Babu', department: 'Computer Science',      email: 'ramesh@college.edu', phone: '9876543210' },
        { userId: f2User._id, name: 'Dr. Priya Sharma',department: 'Information Technology', email: 'priya@college.edu',  phone: '9876543211' },
    ]);
    console.log('🎓 Faculty created');

    // ── Students ───────────────────────────────────
    await Student.insertMany([
        { userId: s1User._id, name: 'Arjun Krishnan', registerNumber: 'CS2021001', department: 'Computer Science',      email: 'arjun@student.edu', phone: '9876500001', facultyAdvisor: fac1._id, cgpa: 8.75, year: 3, section: 'A' },
        { userId: s2User._id, name: 'Meena Sundaram', registerNumber: 'CS2021002', department: 'Computer Science',      email: 'meena@student.edu', phone: '9876500002', facultyAdvisor: fac1._id, cgpa: 9.10, year: 3, section: 'A' },
        { userId: s3User._id, name: 'Vikram Raja',    registerNumber: 'IT2021001', department: 'Information Technology', email: 'vikram@student.edu',phone: '9876500003', facultyAdvisor: fac2._id, cgpa: 7.85, year: 3, section: 'B' },
        { userId: s4User._id, name: 'Divya Lakshmi',  registerNumber: 'IT2021002', department: 'Information Technology', email: 'divya@student.edu', phone: '9876500004', facultyAdvisor: fac2._id, cgpa: 8.50, year: 3, section: 'B' },
    ]);
    console.log('🧑‍🎓 Students created');

    // ── Announcements ──────────────────────────────
    await Announcement.insertMany([
        {
            title: 'End Semester Examination Schedule',
            message: 'The end semester examinations will commence from 15th April 2025. Students are advised to check the detailed timetable on the college portal and prepare accordingly. Hall tickets will be distributed one week before the exam.',
            createdBy: adminUser._id, creatorName: 'Dr. Admin Kumar', creatorRole: 'admin',
        },
        {
            title: 'Project Submission Deadline Extended',
            message: 'The final year project submission deadline has been extended to 30th March 2025. All students must submit their reports in the prescribed format. Late submissions will not be entertained under any circumstances.',
            createdBy: f1User._id, creatorName: 'Dr. Ramesh Babu', creatorRole: 'faculty',
        },
    ]);
    console.log('📢 Announcements created');

    await mongoose.disconnect();
    console.log('\n✅ Seeding complete!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📋  Demo Credentials');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('  Admin   → admin@college.edu   / admin123');
    console.log('  Faculty → ramesh@college.edu  / faculty123');
    console.log('  Faculty → priya@college.edu   / faculty123');
    console.log('  Student → arjun@student.edu   / student123');
    console.log('  Student → meena@student.edu   / student123');
    console.log('  Student → vikram@student.edu  / student123');
    console.log('  Student → divya@student.edu   / student123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

seed().catch(err => { console.error('❌ Seed failed:', err); process.exit(1); });
