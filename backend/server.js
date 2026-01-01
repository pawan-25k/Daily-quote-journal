const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const ENTRIES_FILE = path.join(__dirname, 'entries.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Motivational quotes
const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.", author: "Roy T. Bennett" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Your limitation—it's only your imagination.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" }
];

// Initialize entries file if it doesn't exist
async function initializeEntriesFile() {
  try {
    await fs.access(ENTRIES_FILE);
  } catch {
    await fs.writeFile(ENTRIES_FILE, JSON.stringify([], null, 2));
  }
}

// Get daily quote
app.get('/api/quote', (req, res) => {
  const today = new Date().toDateString();
  const quoteIndex = Math.floor(Math.random() * quotes.length);
  res.json(quotes[quoteIndex]);
});

// Get all entries
app.get('/api/entries', async (req, res) => {
  try {
    const data = await fs.readFile(ENTRIES_FILE, 'utf8');
    const entries = JSON.parse(data);
    res.json(entries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read entries' });
  }
});

// Create new entry
app.post('/api/entries', async (req, res) => {
  try {
    const { title, content } = req.body;
    const data = await fs.readFile(ENTRIES_FILE, 'utf8');
    const entries = JSON.parse(data);
    
    const newEntry = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    entries.unshift(newEntry);
    await fs.writeFile(ENTRIES_FILE, JSON.stringify(entries, null, 2));
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create entry' });
  }
});

// Update entry
app.put('/api/entries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const data = await fs.readFile(ENTRIES_FILE, 'utf8');
    const entries = JSON.parse(data);
    
    const entryIndex = entries.findIndex(e => e.id === id);
    if (entryIndex === -1) {
      return res.status(404).json({ error: 'Entry not found' });
    }
    
    entries[entryIndex] = {
      ...entries[entryIndex],
      title,
      content,
      updatedAt: new Date().toISOString()
    };
    
    await fs.writeFile(ENTRIES_FILE, JSON.stringify(entries, null, 2));
    res.json(entries[entryIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update entry' });
  }
});

// Delete entry
app.delete('/api/entries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fs.readFile(ENTRIES_FILE, 'utf8');
    let entries = JSON.parse(data);
    
    const entryIndex = entries.findIndex(e => e.id === id);
    if (entryIndex === -1) {
      return res.status(404).json({ error: 'Entry not found' });
    }
    
    entries = entries.filter(e => e.id !== id);
    await fs.writeFile(ENTRIES_FILE, JSON.stringify(entries, null, 2));
    res.json({ message: 'Entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete entry' });
  }
});

// Start server
initializeEntriesFile().then(() => {
  app.listen(PORT, () => {
    console.log(`✨ Motivational Journal server running at http://localhost:${PORT}`);
  });
});