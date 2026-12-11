const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ================= ΔΙΑΓΝΩΣΤΙΚΑ =================
console.log("--- ΕΛΕΓΧΟΣ ΦΑΚΕΛΩΝ ---");
console.log("Το __dirname είναι:", __dirname);
console.log("Περιεχόμενα του __dirname:", fs.readdirSync(__dirname));
const publicDir = path.join(__dirname, 'public');
if (fs.existsSync(publicDir)) {
    console.log("Το public υπάρχει! Περιεχόμενα:", fs.readdirSync(publicDir));
} else {
    console.log("ΠΡΟΣΟΧΗ: Ο φάκελος public ΔΕΝ ΥΠΑΡΧΕΙ στο", __dirname);
}
console.log("------------------------");
// ===============================================

const DB_FILE = path.join(__dirname, 'database.json');

if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], entries: [], groups: [] }));
}

app.get('/api/data', (req, res) => {
    try {
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
        res.json(data);
    } catch(e) {
        res.json({ users: [], entries: [], groups: [] });
    }
});

app.post('/api/data', (req, res) => {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(req.body, null, 2));
        res.json({ success: true });
    } catch(e) {
        res.status(500).json({ error: e.message });
    }
});

// Σερβίρει το frontend
app.use(express.static(publicDir));

app.get('*', (req, res) => {
    const filePath = path.join(publicDir, 'index.html');
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).send(`<h1>Το index.html δεν βρέθηκε!</h1><p>Δες τα Logs στο Render για να δεις τι αρχεία υπάρχουν.</p>`);
    }
});

app.listen(PORT, () => {
    console.log(`Ο Server τρέχει στο port ${PORT}`);
});
