const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'manifestations.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize data file
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// Helper functions
function readEntries() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeEntries(entries) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing entries:', error);
    return false;
  }
}

// API: Get all entries
app.get('/api/entries', (req, res) => {
  try {
    const entries = readEntries();
    res.json(entries);
  } catch (error) {
    console.error('Error fetching entries:', error);
    res.status(500).json({ error: 'Failed to fetch entries' });
  }
});

// API: Add new entry
app.post('/api/entries', (req, res) => {
  try {
    const { id, serial, name, stream, year, iit, ts } = req.body;
    
    if (!id || !serial || !name || !stream || !year || !iit || !ts) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const entries = readEntries();
    entries.push({ id, serial, name, stream, year, iit, ts });
    
    if (writeEntries(entries)) {
      res.json({ success: true, entry: { id, serial, name, stream, year, iit, ts } });
    } else {
      res.status(500).json({ error: 'Failed to save entry' });
    }
  } catch (error) {
    console.error('Error saving entry:', error);
    res.status(500).json({ error: 'Failed to save entry' });
  }
});

// Serve the main HTML file at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
