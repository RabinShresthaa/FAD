import mysql, { Pool } from "mysql2/promise";

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Create a connection pool
export const pool: Pool = mysql.createPool(dbConfig);

// Test database connection
export const testConnection = async (): Promise<void> => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Connected to MySQL database successfully");
    connection.release();
  } catch (error: any) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1); // Stop server if DB is not reachable
  }
};

export class Database {
  static async getUserByCredentials(email: string, password: string) {
    const [rows] = await pool.execute(
      "SELECT id, email, verified, created_at FROM users WHERE email = ? AND password = ?",
      [email, password]
    );
    return (rows as any[])[0] || null;
  }

  static async getUserByEmail(email: string) {
    const [rows] = await pool.execute(
      "SELECT id, email, password_hash, is_verified , created_at FROM users WHERE email = ?",
      [email]
    );
    return (rows as any[])[0] || null;
  }

  static async createUser(name: string, email: string, password_hash: string) {
    const [result] = await pool.execute(
      "INSERT INTO users (name,email, password_hash, is_verified) VALUES (?,?, ?, FALSE)",
      [name, email, password_hash]
    );
    return (result as any).insertId;
  }

  static async verifyUser(email: string) {
    const [result] = await pool.execute(
      "UPDATE users SET  is_verified = TRUE WHERE email = ?",
      [email]
    );
    return (result as any).affectedRows > 0;
  }

  static async createVerificationCode(userId: number, code: string) {
    await pool.execute(
      `UPDATE users 
     SET verification_code = ?, 
         verification_expires_at = DATE_ADD(NOW(), INTERVAL 1 HOUR)
     WHERE id = ?`,
      [code, userId]
    );
  }
  static async verifyCode(userId: number, code: string) {
    const [rows] = await pool.execute(
      `SELECT * FROM users 
     WHERE id = ? 
       AND verification_code = ?`,
      [userId, code]
    );
    console.log(rows);

    if ((rows as any[]).length > 0) {
      await pool.execute(
        `UPDATE users 
       SET is_verified = 1, 
           is_email_verified = 1, 
           verification_code = NULL, 
           verification_expires_at = NULL 
       WHERE id = ?`,
        [userId]
      );
      return true;
    }

    return false;
  }

  static async saveVerificationCode(userId: number, code: string) {
    await pool.execute(
      `UPDATE users 
     SET verification_code = ?, verification_expires_at = DATE_ADD(NOW(), INTERVAL 1 HOUR) 
     WHERE id = ?`,
      [code, userId]
    );
  }

  static async getAllUsers() {
    const [rows] = await pool.execute(
      `SELECT id, email, is_verified, is_email_verified, created_at 
     FROM users 
     ORDER BY created_at DESC`
    );
    return rows as any[];
  }

  static async deleteUser(email: string) {
    const [result] = await pool.execute(`DELETE FROM users WHERE email = ?`, [
      email,
    ]);
    return (result as any).affectedRows > 0;
  }

  static async saveResetCode(userId: number, code: string) {
    await pool.execute(
      `UPDATE users 
     SET reset_token = ?, reset_token_expires_at = DATE_ADD(NOW(), INTERVAL 1 HOUR) 
     WHERE id = ?`,
      [code, userId]
    );
  }

  static async verifyResetCode(userId: number, code: string) {
    const [rows] = await pool.execute(
      `SELECT id FROM users 
     WHERE id = ? AND reset_token = ? AND reset_token_expires_at > NOW()`,
      [userId, code]
    );
    return (rows as any[]).length > 0;
  }

  static async updateUserPassword(email: string, passwordHash: string) {
    await pool.execute(
      `UPDATE users 
     SET password_hash = ?, reset_token = NULL, reset_token_expires_at = NULL 
     WHERE email = ?`,
      [passwordHash, email]
    );
  }
}
