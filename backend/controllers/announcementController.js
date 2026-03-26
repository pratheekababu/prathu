const Announcement = require('../models/Announcement');
const PDFDocument   = require('pdfkit');

exports.getAll = async (req, res) => {
    try {
        const announcements = await Announcement.find().sort({ createdTime: -1 });
        res.json({ success: true, announcements });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.create = async (req, res) => {
    const { title, message } = req.body;
    if (!title || !message) return res.status(400).json({ success: false, message: 'Title and message required.' });
    try {
        await Announcement.create({ title, message, createdBy: req.user.id, creatorName: req.user.name, creatorRole: req.user.role });
        res.json({ success: true, message: 'Announcement created.' });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.remove = async (req, res) => {
    try {
        await Announcement.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted.' });
    } catch {
        res.status(500).json({ success: false, message: 'Server error.' });
    }
};

exports.downloadPDF = async (req, res) => {
    try {
        const ann = await Announcement.findById(req.params.id);
        if (!ann) return res.status(404).json({ success: false, message: 'Not found.' });

        const doc = new PDFDocument({ margin: 60 });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="announcement_${ann._id}.pdf"`);
        doc.pipe(res);

        // Header
        doc.rect(0, 0, doc.page.width, 95).fill('#0f2b46');
        doc.fillColor('#ffffff').fontSize(20).font('Helvetica-Bold')
           .text('Academic Data Tamper Detection Platform', 60, 22, { align: 'center' });
        doc.fontSize(11).font('Helvetica')
           .text('Official Announcement', 60, 52, { align: 'center' });
        doc.fontSize(9).fillColor('rgba(255,255,255,0.6)')
           .text('Confidential — For Internal Use Only', 60, 72, { align: 'center' });

        doc.moveDown(3.5);

        // Title
        doc.fillColor('#0f2b46').fontSize(19).font('Helvetica-Bold')
           .text(ann.title, { align: 'center' });
        doc.moveDown(0.4);
        doc.strokeColor('#e63946').lineWidth(2.5).moveTo(60, doc.y).lineTo(550, doc.y).stroke();
        doc.moveDown(1);

        // Meta
        const date = new Date(ann.createdTime).toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' });
        doc.fillColor('#555').fontSize(10).font('Helvetica')
           .text(`Posted by: ${ann.creatorName} (${ann.creatorRole.charAt(0).toUpperCase() + ann.creatorRole.slice(1)})`)
           .text(`Date & Time: ${date}`);

        doc.moveDown(1);
        doc.strokeColor('#e0e0e0').lineWidth(1).moveTo(60, doc.y).lineTo(550, doc.y).stroke();
        doc.moveDown(1);

        // Message
        doc.fillColor('#1a1a2e').fontSize(12).font('Helvetica')
           .text(ann.message, { align: 'justify', lineGap: 5 });

        doc.moveDown(3);
        doc.strokeColor('#e0e0e0').lineWidth(1).moveTo(60, doc.y).lineTo(550, doc.y).stroke();
        doc.moveDown(0.8);
        doc.fillColor('#999').fontSize(9)
           .text('This is an official communication from the Academic Tamper Detection Platform.', { align: 'center' })
           .text('Contact the administration for clarifications.', { align: 'center' });

        doc.end();
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'PDF generation error.' });
    }
};
