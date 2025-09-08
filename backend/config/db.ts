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
    process.exit(1);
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
    const [rows] = await pool.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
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
      `SELECT * 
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

  static async createFacility(name: string) {
    const [result] = await pool.execute(
      `INSERT INTO facilities (name, description, business_type, contact_person, email, phone, address, website, logo, status) 
       VALUES (?, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'active')`,
      [name]
    );

    return (result as any).insertId;
  }

  static async getAllAds() {
    const [rows] = await pool.execute(
      `SELECT 
        a.*, 
        f.id AS facility_id,
        f.name AS facility_name
        FROM ad_campaigns a
        JOIN facilities f ON a.facility_id = f.id
        ORDER BY a.created_at DESC;
`
    );
    return rows as any[];
  }

  static async getAdById(id: number) {
    const [rows] = await pool.execute(
      `SELECT * FROM ad_campaigns WHERE id = ?`,
      [id]
    );
    return (rows as any[])[0] || null;
  }

  static async createAdCampaign(data: {
    facility_id: number;
    title: string;
    description?: string;
    ad_type: "image" | "video";
    content_url?: string;
    file_size?: number;
    budget: number;
    target_views?: number;
    start_date?: string;
    end_date?: string;
    created_by?: number;
  }) {
    const {
      facility_id,
      title,
      description,
      ad_type,
      content_url,
      file_size,
      budget,
      target_views,
      start_date,
      end_date,
      created_by,
    } = data;

    const [result] = await pool.execute(
      `INSERT INTO ad_campaigns
      (facility_id, title, description, ad_type, content_url, file_size, budget, target_views, status, start_date, end_date, created_by) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?)`,
      [
        facility_id,
        title,
        description || null,
        ad_type,
        content_url || null,
        file_size || null,
        budget,
        target_views || null,
        start_date || null,
        end_date || null,
        created_by || null,
      ]
    );

    return (result as any).insertId;
  }

  static async updateAd(id: number, data: any) {
    const {
      title,
      ad_type,
      budget,
      target_views,
      status,
      content_url,
      file_size,
    } = data;

    const [result] = await pool.execute(
      `UPDATE ad_campaigns 
       SET title = ?, ad_type = ?, budget = ?, target_views = ?, status = ?, content_url = ?, file_size = ? 
       WHERE id = ?`,
      [title, ad_type, budget, target_views, status, content_url, file_size, id]
    );

    return (result as any).affectedRows > 0;
  }

  static async updateAdStatus(id: number, status: string) {
    const [result] = await pool.execute(
      `UPDATE ad_campaigns SET status = ? WHERE id = ?`,
      [status, id]
    );
    return (result as any).affectedRows > 0;
  }

  static async deleteAd(id: number) {
    const [result] = await pool.execute(
      `DELETE FROM ad_campaigns WHERE id = ?`,
      [id]
    );
    return (result as any).affectedRows > 0;
  }

  static async recordAdView(data: {
    user_id: number;
    campaign_id: number;
    view_duration: number;
    full_duration: number;
    device_type?: string;
    ip_address?: string;
  }) {
    const {
      user_id,
      campaign_id,
      view_duration,
      full_duration,
      device_type,
      ip_address,
    } = data;

    const [campaignRows] = await pool.execute(
      "SELECT cost_per_view, ad_type FROM ad_campaigns WHERE id = ?",
      [campaign_id]
    );

    if ((campaignRows as any[]).length === 0)
      throw new Error("Campaign not found");
    const campaign = (campaignRows as any)[0];

    let completion_percentage = 0;
    let is_completed = 0;

    if (campaign.ad_type === "video") {
      completion_percentage = Math.min(
        (view_duration / full_duration) * 100,
        100
      );
      is_completed = completion_percentage === 100 ? 1 : 0;
    } else {
      completion_percentage = 100;
      is_completed = 1;
    }

    const earnings = (campaign.cost_per_view * completion_percentage) / 100;

    await pool.execute(
      `INSERT INTO user_ad_views 
       (user_id, campaign_id, view_duration, full_duration, completion_percentage, device_type, ip_address, is_completed, earnings, view_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURDATE())`,
      [
        user_id,
        campaign_id,
        view_duration,
        full_duration,
        completion_percentage,
        device_type || null,
        ip_address || null,
        is_completed,
        earnings,
      ]
    );

    await pool.execute(
      `UPDATE users 
       SET total_earned = total_earned + ?, 
           current_balance = current_balance + ?, 
           ads_watched_count = ads_watched_count + 1
       WHERE id = ?`,
      [earnings, earnings, user_id]
    );

    await pool.execute(
      `UPDATE ad_campaigns
       SET spent_amount = spent_amount + ?, 
           actual_views = actual_views + 1
       WHERE id = ?`,
      [earnings, campaign_id]
    );

    return { earnings, completion_percentage, is_completed };
  }
}
