const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({ margin: 50 });
doc.pipe(fs.createWriteStream('public/LakhanResume.pdf'));

doc.fontSize(24).text('Lakhansing Narsing Patil', { align: 'center' });
doc.fontSize(12).text('Software Engineer | Gen AI Engineer | Android Developer', { align: 'center' });
doc.moveDown();
doc.text('Email: lakhannpatil2211@gmail.com | LinkedIn: linkedin.com/in/lakhansing-patil99', { align: 'center' });
doc.moveDown(2);

doc.fontSize(16).text('EXPERIENCE', { underline: true });
doc.moveDown(0.5);
doc.fontSize(14).text('Bosch Pvt. Ltd.');
doc.fontSize(12).text('Gen AI Intern (Apr 2026 - Jul 2026)');
doc.text('Developed Agentic AI workflows using Databricks, automated business processes using APIs and AI agents, and applied Generative AI and LLMs in manufacturing solutions.');
doc.moveDown();

doc.fontSize(14).text('Google');
doc.fontSize(12).text('Frontend Developer Intern (May 2025 - Jul 2025)');
doc.text('Worked on integrating REST APIs in React apps. Gained practical experience in testing, data fetching, and performance optimization.');
doc.moveDown();

doc.fontSize(16).text('EDUCATION', { underline: true });
doc.moveDown(0.5);
doc.fontSize(14).text('SITRC, Sandip Foundation');
doc.fontSize(12).text('B.Tech, Computer Engineering (2023 - 2027)');
doc.text('CGPA: 8.59/10');
doc.moveDown(2);

doc.fontSize(16).text('PROJECTS', { underline: true });
doc.moveDown(0.5);
doc.text('1. AutoNQ AI: AI-Powered Audit Intelligence Platform at Bosch using Databricks.');
doc.text('2. Locklet Pro: Android Security & Password Manager using ML Kit and AES-256.');
doc.text('3. RansomShield AI: Enterprise Ransomware Detection using XGBoost and FastAPI.');

doc.end();
