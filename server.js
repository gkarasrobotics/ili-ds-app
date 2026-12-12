const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ====================================================
// ΒΑΛΕ ΕΔΩ ΤΑ ΔΙΚΑ ΣΟΥ ΚΛΕΙΔΙΑ ΑΠΟ ΤΟ JSONBIN.IO
const JSONBIN_ID = '6b1cea8975de94618d54e9f2';
const JSONBIN_KEY = '$2a$10$narPYG9d/H3L2dp3fPtmy.lsL4v4ACNpSmZ2oIV.JqHKzx0dlS1hu';
// ====================================================

const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_ID}`;

// Διάβασμα δεδομένων από το JSONBin
app.get('/api/data', async (req, res) => {
    try {
        const response = await fetch(`${JSONBIN_URL}/latest`, {
            headers: { 'X-Master-Key': JSONBIN_KEY }
        });
        const result = await response.json();
        res.json(result.record);
    } catch(e) {
        console.error("Σφάλμα ανάγνωσης:", e);
        res.status(500).json({ error: e.message });
    }
});

// Αποθήκευση δεδομένων στο JSONBin
app.post('/api/data', async (req, res) => {
    try {
        await fetch(JSONBIN_URL, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-Master-Key': JSONBIN_KEY
            },
            body: JSON.stringify(req.body)
        });
        res.json({ success: true });
    } catch(e) {
        console.error("Σφάλμα αποθήκευσης:", e);
        res.status(500).json({ error: e.message });
    }
});

// Σερβίρει το frontend (το index.html)
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Ο Server τρέχει στο port ${PORT}`);
});
