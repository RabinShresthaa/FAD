// db.js - MySQL Database Connection
const mysql = require('mysql2/promise');

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'your_mysql_password', // Change this to your MySQL password
  database: 'login_system',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create connection pool for better performance
const pool = mysql.createPool(dbConfig);

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database successfully');
    connection.release();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

// Database helper functions
class Database {
  // Get user by email and password
  static async getUserByCredentials(email, password) {
    const [rows] = await pool.execute(
      'SELECT id, email, verified, created_at FROM users WHERE email = ? AND password = ?',
      [email, password]
    );
    return rows[0] || null;
  }

  // Get user by email only
  static async getUserByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT id, email, password, verified, created_at FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  // Create new user
  static async createUser(email, password) {
    const [result] = await pool.execute(
      'INSERT INTO users (email, password, verified) VALUES (?, ?, FALSE)',
      [email, password]
    );
    return result.insertId;
  }

  // Verify user email
  static async verifyUser(email) {
    const [result] = await pool.execute(
      'UPDATE users SET verified = TRUE WHERE email = ?',
      [email]
    );
    return result.affectedRows > 0;
  }

  // Create verification code
  static async createVerificationCode(userId, code) {
    await pool.execute(
      'INSERT INTO verification_codes (user_id, code, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 1 HOUR))',
      [userId, code]
    );
  }

  // Verify code
  static async verifyCode(userId, code) {
    const [rows] = await pool.execute(
      'SELECT id FROM verification_codes WHERE user_id = ? AND code = ? AND expires_at > NOW() AND used = FALSE',
      [userId, code]
    );
    
    if (rows.length > 0) {
      // Mark code as used
      await pool.execute(
        'UPDATE verification_codes SET used = TRUE WHERE id = ?',
        [rows[0].id]
      );
      return true;
    }
    return false;
  }

  // Get all users (for testing)
  static async getAllUsers() {
    const [rows] = await pool.execute(
      'SELECT id, email, verified, created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  }

  // Delete user (for testing)
  static async deleteUser(email) {
    const [result] = await pool.execute(
      'DELETE FROM users WHERE email = ?',
      [email]
    );
    return result.affectedRows > 0;
  }
}

module.exports = { pool, testConnection, Database };