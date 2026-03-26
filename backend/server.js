const express  = require('express');
const cors     = require('cors');
const path     = require('path');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
app.use('/api/auth',          require('./routes/auth'));
app.use('/api/students',      require('./routes/students'));
app.use('/api/faculty',       require('./routes/faculty'));
app.use('/api/edit-requests', require('./routes/editRequests'));
app.use('/api/edit-logs',     require('./routes/editLogs'));
app.use('/api/announcements', require('./routes/announcements'));

// Fallback to login
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../frontend/login.html')));

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running → http://localhost:${PORT}`);
    console.log(`🌿 Database: MongoDB (${process.env.MONGO_URI})`);
});
