import mysql, { Pool } from "mysql2/promise";
import { SystemSetting, User } from "../types";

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

  static async getUserById(id: number) {
    const [rows] = await pool.execute("SELECT * FROM users WHERE id = ?", [id]);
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

  static async updateUser(id: number, data: any) {
    const { name, username, email, phone, bio, profile_picture } = data;

    const [result] = await pool.execute(
      `UPDATE users 
       SET name = ?, username = ?, email = ?, phone = ?, bio = ?, profile_picture = ? 
       WHERE id = ?`,
      [name, username, email, phone, bio, profile_picture, id]
    );

    return (result as any).affectedRows > 0;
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

  static async updateUserPassword(id: string, passwordHash: string) {
    await pool.execute(
      `UPDATE users 
     SET password_hash = ?, reset_token = NULL, reset_token_expires_at = NULL 
     WHERE id = ?`,
      [passwordHash, id]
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
    completion_percentage: number;
    quality_watched?: string | null;
    is_completed: boolean;
  }) {
    const {
      user_id,
      campaign_id,
      view_duration,
      full_duration,
      device_type,
      ip_address,
      completion_percentage,
      quality_watched = "1080P",
      is_completed,
    } = data;

    const [campaignRows] = await pool.execute(
      "SELECT cost_per_view, ad_type FROM ad_campaigns WHERE id = ?",
      [campaign_id]
    );

    if ((campaignRows as any[]).length === 0)
      throw new Error("Campaign not found");
    const campaign = (campaignRows as any)[0];

    const earnings = (campaign.cost_per_view * completion_percentage) / 100;

    await pool.execute(
      `INSERT INTO user_ad_views 
       (user_id, campaign_id, view_duration, full_duration, completion_percentage, device_type, ip_address, is_completed, earnings, view_date,quality_watched)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURDATE(),?)`,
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
        quality_watched,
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

  static async getTotalUsers() {
    const [result] = await pool.execute(
      "SELECT COUNT(*) as totalUsers FROM users"
    );
    return (result as any)[0].totalUsers;
  }

  static async getActiveAds() {
    const [result] = await pool.execute(
      "SELECT COUNT(*) as activeAds FROM ad_campaigns WHERE status = ?",
      ["active"]
    );
    return (result as any)[0].activeAds;
  }

  static async getTotalRevenue() {
    const [result] = await pool.execute(
      "SELECT SUM(budget) as totalRevenue FROM ad_campaigns"
    );
    return (result as any)[0].totalRevenue || 0;
  }

  static async getAdViewsToday() {
    const [result] = await pool.execute(
      "SELECT COUNT(*) as adViewsToday FROM user_ad_views WHERE view_date = CURDATE()"
    );
    return (result as any)[0].adViewsToday || 0;
  }

  static async getRecentAds() {
    const [result] = await pool.execute(
      `SELECT * 
       FROM ad_campaigns
       ORDER BY created_at DESC
       LIMIT 2`
    );
    return result as any[];
  }

  static async getUserStats() {
    const [rows] = await pool.execute(
      `SELECT 
       COUNT(*) AS totalUsers,
       SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS activeUsers,
       SUM(CASE WHEN status = 'suspended' THEN 1 ELSE 0 END) AS suspendedUsers,
       (
         SELECT COALESCE(SUM(earnings), 0) 
         FROM user_ad_views 
         WHERE is_paid = 1
       ) AS totalPayouts
     FROM users`
    );

    const result = (rows as any)[0];

    return {
      totalUsers: Number(result.totalUsers),
      activeUsers: Number(result.activeUsers),
      suspendedUsers: Number(result.suspendedUsers),
      totalPayouts: Number(result.totalPayouts),
    };
  }

  static async getStats(timeframe: "7d" | "30d" | "90d" | "1yr") {
    const daysMap: Record<string, number> = {
      "7d": 7,
      "30d": 30,
      "90d": 90,
      "1yr": 365,
    };
    const days = daysMap[timeframe] || 7;

    const [views] = await pool.execute(
      `SELECT COUNT(*) AS total_views 
     FROM user_ad_views
     WHERE view_date >= DATE_SUB(CURDATE(), INTERVAL ? DAY)`,
      [days]
    );

    const [users] = await pool.execute(
      `SELECT COUNT(*) AS active_users 
     FROM users 
     WHERE status='active' 
       AND created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)`,
      [days]
    );

    const [revenue] = await pool.execute(
      `SELECT SUM(spent_amount) AS revenue 
     FROM ad_campaigns
     WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)`,
      [days]
    );

    const [ctr] = await pool.execute(
      `SELECT AVG(click_through_rate) AS avg_ctr 
     FROM ad_campaigns
     WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)`,
      [days]
    );

    return {
      totalViews: (views as any)[0].total_views || 0,
      activeUsers: (users as any)[0].active_users || 0,
      revenueGenerated: (revenue as any)[0].revenue || 0,
      avgCTR: (ctr as any)[0].avg_ctr || 0,
    };
  }

  static async getWeeklyEngagement() {
    const [rows] = await pool.execute(
      `SELECT 
        DATE(view_date) AS date, 
        COUNT(*) AS total_views, 
        COUNT(DISTINCT user_id) AS active_users 
     FROM user_ad_views 
     WHERE view_date >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) 
     GROUP BY DATE(view_date) 
     ORDER BY date;`
    );

    const dataMap = new Map(
      (rows as any[]).map((r) => [
        new Date(r.date).toISOString().split("T")[0],
        {
          total_views: r.total_views,
          active_users: r.active_users,
        },
      ])
    );

    const result: any[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const dayName = d.toLocaleDateString("en-US", { weekday: "long" });

      result.push({
        date: dateStr,
        day: dayName,
        total_views: dataMap.get(dateStr)?.total_views || 0,
        active_users: dataMap.get(dateStr)?.active_users || 0,
      });
    }

    return result;
  }

  static async getTopAds(timeframe: "7d" | "30d" | "90d" | "1yr") {
    const daysMap: Record<string, number> = {
      "7d": 7,
      "30d": 30,
      "90d": 90,
      "1yr": 365,
    };
    const days = daysMap[timeframe] || 7;

    const [rows] = await pool.execute(
      `SELECT 
       title,
       actual_views AS views,
       click_through_rate AS ctr,
       spent_amount AS revenue
     FROM ad_campaigns
     WHERE start_date >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
     ORDER BY spent_amount DESC
     LIMIT 5`,
      [days]
    );

    return rows as any[];
  }

  static async getRevenueBreakdown(timeframe: "7d" | "30d" | "90d" | "1yr") {
    const daysMap: Record<string, number> = {
      "7d": 7,
      "30d": 30,
      "90d": 90,
      "1yr": 365,
    };
    const days = daysMap[timeframe] || 7;

    const [facilities] = await pool.execute(
      `SELECT SUM(spent_amount) AS revenue_facilities 
     FROM ad_campaigns
     WHERE start_date >= DATE_SUB(CURDATE(), INTERVAL ? DAY)`,
      [days]
    );

    const [paidUsers] = await pool.execute(
      `SELECT SUM(earnings) AS paid_users 
     FROM user_ad_views 
     WHERE is_paid=1 
       AND view_date >= DATE_SUB(CURDATE(), INTERVAL ? DAY)`,
      [days]
    );

    const netProfit =
      ((facilities as any)[0].revenue_facilities || 0) -
      ((paidUsers as any)[0].paid_users || 0);

    return {
      revenueFromFacilities: (facilities as any)[0].revenue_facilities || 0,
      paidToUsers: (paidUsers as any)[0].paid_users || 0,
      netProfit,
    };
  }

  static async getTransactionStats() {
    try {
      const [rows] = await pool.execute(`
      SELECT
        SUM(CASE WHEN type = 'revenue' AND status = 'completed' THEN amount ELSE 0 END) AS total_revenue,
        SUM(CASE WHEN type = 'payout' AND status = 'completed' THEN amount ELSE 0 END) AS total_payouts,
        SUM(CASE WHEN type = 'payout' AND status = 'pending' THEN amount ELSE 0 END) AS pending_payouts,
        COUNT(CASE WHEN status = 'failed' THEN 1 END) AS failed_transactions
      FROM transactions;
    `);

      const [methods] = await pool.execute(`
      SELECT 
        pm.method AS payment_method,
        COUNT(t.id) AS total_transactions,
        SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) AS success_count,
        COALESCE(SUM(CASE WHEN t.status = 'completed' THEN t.amount ELSE 0 END), 0) AS volume
      FROM (
        SELECT 'esewa' AS method
        UNION ALL SELECT 'khalti'
        UNION ALL SELECT 'bank_transfer'
        UNION ALL SELECT 'digital_wallet'
      ) pm
      LEFT JOIN transactions t ON t.payment_method = pm.method
      GROUP BY pm.method;
    `);

      const methodStats = (methods as any[]).reduce((acc, m) => {
        acc[m.payment_method] = {
          total_transactions: Number(m.total_transactions) || 0,
          success_rate:
            Number(m.total_transactions) > 0
              ? (
                  (Number(m.success_count) / Number(m.total_transactions)) *
                  100
                ).toFixed(1) + "%"
              : "0%",
          volume: Number(m.volume || 0).toFixed(2),
        };
        return acc;
      }, {} as Record<string, { total_transactions: number; success_rate: string; volume: string }>);

      return {
        total_revenue: Number((rows as any)[0].total_revenue || 0).toFixed(2),
        total_payouts: Number((rows as any)[0].total_payouts || 0).toFixed(2),
        pending_payouts: Number((rows as any)[0].pending_payouts || 0).toFixed(
          2
        ),
        failed_transactions: Number((rows as any)[0].failed_transactions) || 0,
        payment_methods: methodStats,
      };
    } catch (err) {
      console.error("TransactionStats error:", err);
      throw new Error("Failed to fetch transaction stats");
    }
  }
  static async getAllPayments() {
    const [rows] = await pool.execute(`
    SELECT 
      t.*,
      u.id AS user_id,
      u.name AS user_name,
      u.email AS user_email,
      u.role AS user_role
    FROM transactions t
    LEFT JOIN users u ON t.user_id = u.id
    ORDER BY t.created_at DESC
  `);

    const result = (rows as any[]).map((row) => ({
      ...row,
      user: {
        id: row.user_id,
        name: row.user_name,
        email: row.user_email,
        role: row.user_role,
      },
    }));

    return result;
  }

  static async updateSettings(
    settings: Record<string, string>,
    category: string,
    updatedBy: number
  ) {
    if (!settings || Object.keys(settings).length === 0) return;

    const keys = Object.keys(settings);
    const values = Object.values(settings);

    const sql = `
      UPDATE system_settings
      SET setting_value = CASE setting_key
        ${keys.map(() => `WHEN ? THEN ?`).join(" ")}
      END,
      updated_by = ?,
      updated_at = CURRENT_TIMESTAMP
      WHERE setting_key IN (${keys.map(() => "?").join(", ")})
        AND category = '${category}'
    `;

    const params = [];
    keys.forEach((key, idx) => {
      params.push(key, values[idx]);
    });
    params.push(updatedBy);
    keys.forEach((key) => params.push(key));

    await pool.execute(sql, params);
  }

  static async getSettings() {
    const [rows] = await pool.execute(
      "SELECT setting_key, setting_value FROM system_settings"
    );

    const settingsArray = rows as {
      setting_key: string;
      setting_value: string;
    }[];

    const settingsObj = settingsArray.reduce((acc, curr) => {
      acc[curr.setting_key] = curr.setting_value;
      return acc;
    }, {} as Record<string, string>);

    return settingsObj;
  }

  static async getNotificationPreferences(adminId: number) {
    const [rows] = await pool.execute(
      "SELECT * FROM notification_preferences WHERE admin_id = ?",
      [adminId]
    );
    return (rows as any)[0];
  }

  static async updateNotificationPreferences(
    adminId: number,
    email_notifications: number,
    security_alerts: number,
    payment_notifications: number,
    system_updates: number
  ) {
    const sql = `
    INSERT INTO notification_preferences 
      (admin_id, email_notifications, security_alerts, payment_notifications, system_updates, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    ON DUPLICATE KEY UPDATE
      email_notifications = VALUES(email_notifications),
      security_alerts = VALUES(security_alerts),
      payment_notifications = VALUES(payment_notifications),
      system_updates = VALUES(system_updates),
      updated_at = CURRENT_TIMESTAMP
  `;

    const [result] = await pool.execute(sql, [
      adminId,
      email_notifications,
      security_alerts,
      payment_notifications,
      system_updates,
    ]);

    return result;
  }
}
