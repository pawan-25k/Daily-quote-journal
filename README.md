# 📔 Motivational Journal App

A beautiful and inspiring journal app that provides daily motivational quotes and lets you write, edit, and manage your personal entries.

## ✨ Features

- **Daily Motivational Quotes** - Get inspired with a new quote every day
- **Create Entries** - Write down your thoughts, goals, and reflections
- **Edit Entries** - Update your entries anytime
- **Delete Entries** - Remove entries you no longer need
- **Responsive Design** - Works beautifully on desktop and mobile
- **Persistent Storage** - All entries saved in JSON file

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm run
   ```
   
4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
motivational-journal/
├── backend/
│   ├── server.js          # Express server
│   └── entries.json       # Data storage (auto-created)
├── frontend/
│   ├── index.html         # Main HTML
│   ├── style.css          # Styling
│   └── script.js          # Frontend logic
└── package.json           # Dependencies
```

## 🛠️ API Endpoints

- `GET /api/quote` - Get daily motivational quote
- `GET /api/entries` - Get all journal entries
- `POST /api/entries` - Create new entry
- `PUT /api/entries/:id` - Update entry
- `DELETE /api/entries/:id` - Delete entry


## 📝 Usage Tips

1. **Write regularly** - Build a daily journaling habit
2. **Be honest** - Your journal is your safe space
3. **Review past entries** - Reflect on your growth
4. **Set goals** - Use entries to track your progress

## 🔒 Data Storage

Entries are stored in `backend/entries.json`. To backup your data, simply copy this file.

## 🤝 Contributing

Feel free to fork this project and add your own features!

## 📄 License

MIT License - feel free to use this project however you'd like!

---

**Happy Journaling! ✍️**