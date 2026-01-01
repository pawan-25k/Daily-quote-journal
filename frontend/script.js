const API_URL = 'http://localhost:3000/api';

let editingEntryId = null;

// DOM Elements
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const entryForm = document.getElementById('entryForm');
const entryTitle = document.getElementById('entryTitle');
const entryContent = document.getElementById('entryContent');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('formTitle');
const entriesList = document.getElementById('entriesList');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadQuote();
    loadEntries();
    
    entryForm.addEventListener('submit', handleSubmit);
    cancelBtn.addEventListener('click', cancelEdit);
});

// Load daily quote
async function loadQuote() {
    try {
        const response = await fetch(`${API_URL}/quote`);
        const quote = await response.json();
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `— ${quote.author}`;
    } catch (error) {
        console.error('Error loading quote:', error);
        quoteText.textContent = 'Every day is a new beginning.';
        quoteAuthor.textContent = '— Unknown';
    }
}

// Load all entries
async function loadEntries() {
    try {
        const response = await fetch(`${API_URL}/entries`);
        const entries = await response.json();
        displayEntries(entries);
    } catch (error) {
        console.error('Error loading entries:', error);
        entriesList.innerHTML = '<p class="no-entries">Failed to load entries.</p>';
    }
}

// Display entries
function displayEntries(entries) {
    if (entries.length === 0) {
        entriesList.innerHTML = '<p class="no-entries">No entries yet. Start writing!</p>';
        return;
    }
    
    entriesList.innerHTML = entries.map(entry => `
        <div class="entry-card" data-id="${entry.id}">
            <div class="entry-header">
                <h3 class="entry-title">${escapeHtml(entry.title)}</h3>
                <div class="entry-actions">
                    <button class="icon-btn edit-btn" onclick="editEntry('${entry.id}')" title="Edit">
                        ✏️
                    </button>
                    <button class="icon-btn delete-btn" onclick="deleteEntry('${entry.id}')" title="Delete">
                        🗑️
                    </button>
                </div>
            </div>
            <p class="entry-content">${escapeHtml(entry.content)}</p>
            <p class="entry-date">
                ${formatDate(entry.createdAt)}
                ${entry.updatedAt !== entry.createdAt ? '(edited)' : ''}
            </p>
        </div>
    `).join('');
}

// Handle form submission
async function handleSubmit(e) {
    e.preventDefault();
    
    const title = entryTitle.value.trim();
    const content = entryContent.value.trim();
    
    if (!title || !content) return;
    
    try {
        if (editingEntryId) {
            // Update existing entry
            await fetch(`${API_URL}/entries/${editingEntryId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content })
            });
        } else {
            // Create new entry
            await fetch(`${API_URL}/entries`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content })
            });
        }
        
        // Reset form and reload entries
        entryForm.reset();
        cancelEdit();
        loadEntries();
    } catch (error) {
        console.error('Error saving entry:', error);
        alert('Failed to save entry. Please try again.');
    }
}

// Edit entry
async function editEntry(id) {
    try {
        const response = await fetch(`${API_URL}/entries`);
        const entries = await response.json();
        const entry = entries.find(e => e.id === id);
        
        if (entry) {
            editingEntryId = id;
            entryTitle.value = entry.title;
            entryContent.value = entry.content;
            formTitle.textContent = 'Edit Entry';
            submitBtn.textContent = 'Update Entry';
            cancelBtn.style.display = 'block';
            
            // Scroll to form
            document.querySelector('.new-entry-section').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    } catch (error) {
        console.error('Error loading entry:', error);
    }
}

// Cancel edit
function cancelEdit() {
    editingEntryId = null;
    entryForm.reset();
    formTitle.textContent = 'Write New Entry';
    submitBtn.textContent = 'Save Entry';
    cancelBtn.style.display = 'none';
}

// Delete entry
async function deleteEntry(id) {
    if (!confirm('Are you sure you want to delete this entry?')) {
        return;
    }
    
    try {
        await fetch(`${API_URL}/entries/${id}`, {
            method: 'DELETE'
        });
        loadEntries();
    } catch (error) {
        console.error('Error deleting entry:', error);
        alert('Failed to delete entry. Please try again.');
    }
}

// Utility functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}