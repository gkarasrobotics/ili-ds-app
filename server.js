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

// Σερβίρει τα στατικά αρχεία (CSS, JS, HTML)
app.use(express.static(path.join(__dirname, 'public')));

// Σε κάθε άλλη διαδρομή, στείλε το index.html
app.get('*', (req, res) => {
    const publicPath = path.join(__dirname, 'public', 'index.html');
    const rootPath = path.join(__dirname, 'index.html');
    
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
    console.log(`Server running on port ${PORT}`);
});
