const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { YoutubeTranscript } = require('youtube-transcript');
const PDFDocument = require('pdfkit');
const cors = require('cors');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get('/api/export-pdf', (req, res) => {
  const doc = new PDFDocument({ margin: 50 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=Vijay_RapidCircle_Strategy.pdf');
  doc.pipe(res);
  
  // Header
  doc.fontSize(22).fillColor('#1e293b').text('Strategic Documentation Roadmap', { align: 'center' });
  doc.fontSize(10).fillColor('#64748b').text('Prepared by Vijay | Senior Technical Writer Candidate', { align: 'center' });
  doc.moveDown(2);

  // 30-60-90 Plan
  const sections = [
    { title: 'Days 1-30: Foundation & Discovery', content: 'Audit existing DITA/XML structures, identify SME bottlenecks, and align with SAFe ART ceremonies.' },
    { title: 'Days 31-60: Automation & Standardization', content: 'Deploy Power Automate flows for documentation syncing and refresh the Transformation Toolkit templates.' },
    { title: 'Days 61-90: Scale & Governance', content: 'Establish a Docs-as-Code governance model and launch the self-service developer/transformation portal.' }
  ];

  sections.forEach(s => {
    doc.fontSize(14).fillColor('#0284c7').text(s.title);
    doc.fontSize(11).fillColor('#334155').text(s.content);
    doc.moveDown();
  });

  doc.end();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));