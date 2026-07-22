const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// JSONBin.io configuration - Get your free key at https://jsonbin.io/
const JSONBIN_KEY = process.env.JSONBIN_KEY || '$2a$10$your-jsonbin-key-here';
const JSONBIN_BIN_ID = process.env.JSONBIN_BIN_ID || 'your-bin-id';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper functions for JSONBin.io
async function readEntries() {
  try {
    const response = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}/latest`, {
      headers: {
        'X-Master-Key': JSONBIN_KEY
      }
    });
    if (!response.ok) return [];
    const data = await response.json();
    return data.record || [];
  } catch (error) {
    console.error('Error reading from JSONBin:', error);
    return [];
  }
}

async function writeEntries(entries) {
  try {
    const response = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Master-Key': JSONBIN_KEY
      },
      body: JSON.stringify(entries)
    });
    return response.ok;
  } catch (error) {
    console.error('Error writing to JSONBin:', error);
    return false;
  }
}

// API: Get all entries
app.get('/api/entries', async (req, res) => {
  try {
    const entries = await readEntries();
    res.json(entries);
  } catch (error) {
    console.error('Error fetching entries:', error);
    res.status(500).json({ error: 'Failed to fetch entries' });
  }
});

// API: Add new entry
app.post('/api/entries', async (req, res) => {
  try {
    const { id, serial, name, stream, year, iit, ts } = req.body;
    
    if (!id || !serial || !name || !stream || !year || !iit || !ts) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const entries = await readEntries();
    entries.push({ id, serial, name, stream, year, iit, ts });
    
    if (await writeEntries(entries)) {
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
