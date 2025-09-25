const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.DB_PATH || path.join(__dirname, '../../database/tasks.db');

class Database {
  constructor() {
    this.db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Error opening database:', err.message);
      } else {
        console.log('Connected to SQLite database');
        this.initializeTables();
      }
    });
  }

  initializeTables() {
    const createTasksTable = `
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        original_input TEXT,
        category TEXT,
        priority INTEGER DEFAULT 3,
        status TEXT DEFAULT 'pending',
        estimated_hours REAL,
        actual_hours REAL,
        due_date TEXT,
        predicted_completion TEXT,
        ai_insights TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    const createCategoriesTable = `
      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL,
        color TEXT DEFAULT '#007bff',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    this.db.run(createTasksTable, (err) => {
      if (err) {
        console.error('Error creating tasks table:', err.message);
      } else {
        console.log('Tasks table ready');
      }
    });

    this.db.run(createCategoriesTable, (err) => {
      if (err) {
        console.error('Error creating categories table:', err.message);
      } else {
        console.log('Categories table ready');
        this.insertDefaultCategories();
      }
    });
  }

  insertDefaultCategories() {
    const defaultCategories = [
      { name: 'Work', color: '#007bff' },
      { name: 'Personal', color: '#28a745' },
      { name: 'Urgent', color: '#dc3545' },
      { name: 'Research', color: '#6f42c1' },
      { name: 'Development', color: '#fd7e14' },
      { name: 'Meeting', color: '#20c997' }
    ];

    defaultCategories.forEach(category => {
      this.db.run(
        'INSERT OR IGNORE INTO categories (name, color) VALUES (?, ?)',
        [category.name, category.color]
      );
    });
  }

  getDb() {
    return this.db;
  }

  close() {
    this.db.close((err) => {
      if (err) {
        console.error('Error closing database:', err.message);
      } else {
        console.log('Database connection closed');
      }
    });
  }
}

module.exports = new Database();