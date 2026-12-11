const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const DB_FILE = path.join(__dirname, 'database.json');

if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], entries: [], groups: [] }));
}

app.get('/api/data', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    res.json(data);
});

app.post('/api/data', (req, res) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(req.body, null, 2));
    res.json({ success: true });
});

// Σερβίρει στατικά αρχεία από τον φάκελο public
app.use(express.static(path.join(__dirname, 'public')));

// Σε κάθε άλλη διαδρομή, στείλε το index.html
app.get('*', (req, res) => {
    const publicPath = path.join(__dirname, 'public', 'index.html');
    const rootPath = path.join(__dirname, 'index.html');
    
    // Ελέγχει αν το index.html είναι μέσα στο public, ή στο root
    if (fs.existsSync(publicPath)) {
        res.sendFile(publicPath);
    } else if (fs.existsSync(rootPath)) {
        res.sendFile(rootPath);
    } else {
        res.status(404).send('<h1>Το index.html δεν βρέθηκε!</h1><p>Ελέγξτε τη δομή των φακέλων στο GitHub.</p>');
    }
});

app.listen(PORT, () => {
    console.log(`Ο Server τρέχει στο port ${PORT}`);
});

// Αποθήκευση δεδομένων
app.post('/api/data', (req, res) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(req.body, null, 2));
    res.json({ success: true });
});

// Σερβίρει το index.html όταν ανοίγει το link
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
