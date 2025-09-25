const database = require('../config/database');
const db = database.getDb();

class Task {
  static async create(taskData) {
    return new Promise((resolve, reject) => {
      const {
        title, description, original_input, category, priority,
        estimated_hours, due_date, predicted_completion, ai_insights
      } = taskData;

      const sql = `
        INSERT INTO tasks (
          title, description, original_input, category, priority,
          estimated_hours, due_date, predicted_completion, ai_insights
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.run(sql, [
        title, description, original_input, category, priority,
        estimated_hours, due_date, predicted_completion, ai_insights
      ], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, ...taskData });
        }
      });
    });
  }

  static async findAll(filters = {}) {
    return new Promise((resolve, reject) => {
      let sql = 'SELECT * FROM tasks WHERE 1=1';
      const params = [];

      if (filters.status) {
        sql += ' AND status = ?';
        params.push(filters.status);
      }

      if (filters.category) {
        sql += ' AND category = ?';
        params.push(filters.category);
      }

      if (filters.priority) {
        sql += ' AND priority = ?';
        params.push(filters.priority);
      }

      sql += ' ORDER BY priority DESC, created_at DESC';

      db.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  static async findById(id) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM tasks WHERE id = ?';
      
      db.get(sql, [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  static async update(id, updates) {
    return new Promise((resolve, reject) => {
      const allowedFields = [
        'title', 'description', 'category', 'priority', 'status',
        'estimated_hours', 'actual_hours', 'due_date', 'predicted_completion'
      ];
      
      const updateFields = [];
      const params = [];

      Object.keys(updates).forEach(key => {
        if (allowedFields.includes(key)) {
          updateFields.push(`${key} = ?`);
          params.push(updates[key]);
        }
      });

      if (updateFields.length === 0) {
        reject(new Error('No valid fields to update'));
        return;
      }

      updateFields.push('updated_at = CURRENT_TIMESTAMP');
      params.push(id);

      const sql = `UPDATE tasks SET ${updateFields.join(', ')} WHERE id = ?`;

      db.run(sql, params, function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
    });
  }

  static async delete(id) {
    return new Promise((resolve, reject) => {
      const sql = 'DELETE FROM tasks WHERE id = ?';
      
      db.run(sql, [id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
    });
  }

  static async getStatistics() {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
          SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
          SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
          AVG(priority) as avg_priority,
          SUM(estimated_hours) as total_estimated_hours,
          SUM(actual_hours) as total_actual_hours
        FROM tasks
      `;
      
      db.get(sql, [], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }
}

module.exports = Task;