-- ===================================================
-- FAD PLATFORM DATABASE SETUP
-- Copy and paste this entire script into MySQL Workbench
-- Then click the Execute button (lightning bolt ⚡)
-- ===================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS fad_platform 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE fad_platform;

-- ===================================================
-- 1. USERS TABLE (End Users)
-- ===================================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
     username VARCHAR(30) DEFAULT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    is_verified BOOLEAN DEFAULT FALSE,
    is_email_verified BOOLEAN DEFAULT FALSE,
    verification_code VARCHAR(6),
    verification_expires_at TIMESTAMP NULL,
    reset_token VARCHAR(100),
    reset_token_expires_at TIMESTAMP NULL,
    status ENUM('active', 'suspended', 'pending', 'blocked') DEFAULT 'pending',
    current_balance DECIMAL(10, 2) DEFAULT 0.00,
    total_earned DECIMAL(10, 2) DEFAULT 0.00,
    ads_watched_count INT DEFAULT 0,
    last_active_at TIMESTAMP NULL,
    ip_address VARCHAR(45),
    device_fingerprint VARCHAR(255),
    profile_picture VARCHAR(500),
    bio TEXT,
    date_of_birth DATE,
    gender ENUM('male', 'female', 'other'),
    location VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_phone (phone),
    INDEX idx_status (status),
    INDEX idx_ip_address (ip_address),
    INDEX idx_verification_code (verification_code),
    INDEX idx_last_active (last_active_at)
);

-- ===================================================
-- 2. ADMIN USERS TABLE
-- ===================================================
CREATE TABLE admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    avatar VARCHAR(500),
    bio TEXT,
    role ENUM('super_admin', 'admin', 'moderator') DEFAULT 'admin',
    is_active BOOLEAN DEFAULT TRUE,
    last_login_at TIMESTAMP NULL,
    login_ip VARCHAR(45),
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret VARCHAR(32),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_role (role)
);

-- ===================================================
-- 3. FACILITIES/BUSINESSES TABLE
-- ===================================================
CREATE TABLE facilities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    business_type VARCHAR(100),
    contact_person VARCHAR(100),
    email VARCHAR(255),
    phone VARCHAR(20),
    address TEXT,
    website VARCHAR(500),
    logo VARCHAR(500),
    status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
    total_spent DECIMAL(12, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_name (name),
    INDEX idx_status (status),
    INDEX idx_business_type (business_type)
);

-- ===================================================
-- 4. AD CAMPAIGNS TABLE
-- ===================================================
CREATE TABLE ad_campaigns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    facility_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    ad_type ENUM('image', 'video') NOT NULL,
    content_url VARCHAR(1000) NOT NULL,
    thumbnail_url VARCHAR(1000),
    file_size BIGINT,
    duration INT,
    dimensions VARCHAR(20),
    budget DECIMAL(10, 2) NOT NULL,
    spent_amount DECIMAL(10, 2) DEFAULT 0.00,
    cost_per_view DECIMAL(5, 2) DEFAULT 1.00,
    target_views INT,
    actual_views INT DEFAULT 0,
    click_through_rate DECIMAL(5, 2) DEFAULT 0.00,
    completion_rate DECIMAL(5, 2) DEFAULT 0.00,
    status ENUM('active', 'paused', 'completed', 'draft') DEFAULT 'draft',
    start_date DATE,
    end_date DATE,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES admin_users(id) ON DELETE SET NULL,
    
    INDEX idx_facility_id (facility_id),
    INDEX idx_status (status),
    INDEX idx_ad_type (ad_type),
    INDEX idx_start_date (start_date),
    INDEX idx_end_date (end_date)
);

-- ===================================================
-- 5. USER AD VIEWS TABLE
-- ===================================================
CREATE TABLE user_ad_views (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    campaign_id INT NOT NULL,
    view_duration INT NOT NULL,
    full_duration INT NOT NULL,
    completion_percentage DECIMAL(5, 2) DEFAULT 0.00,
    quality_watched VARCHAR(10),
    device_type VARCHAR(50),
    ip_address VARCHAR(45),
    is_completed BOOLEAN DEFAULT FALSE,
    earnings DECIMAL(8, 2) DEFAULT 0.00,
    is_paid BOOLEAN DEFAULT FALSE,
    view_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (campaign_id) REFERENCES ad_campaigns(id) ON DELETE CASCADE,
    
    UNIQUE KEY unique_user_ad_date (user_id, campaign_id, view_date),
    INDEX idx_user_id (user_id),
    INDEX idx_campaign_id (campaign_id),
    INDEX idx_view_date (view_date),
    INDEX idx_is_completed (is_completed),
    INDEX idx_is_paid (is_paid)
);

-- ===================================================
-- 6. PAYMENTS/TRANSACTIONS TABLE
-- ===================================================
CREATE TABLE transactions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    transaction_id VARCHAR(100) UNIQUE NOT NULL,
    user_id INT,
    facility_id INT,
    type ENUM('payout', 'revenue', 'refund', 'bonus') NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'NPR',
    payment_method ENUM('esewa', 'khalti', 'bank_transfer', 'digital_wallet') NOT NULL,
    payment_reference VARCHAR(200),
    status ENUM('pending', 'completed', 'failed', 'cancelled') DEFAULT 'pending',
    description TEXT,
    processed_by INT,
    processed_at TIMESTAMP NULL,
    failure_reason TEXT,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE SET NULL,
    FOREIGN KEY (processed_by) REFERENCES admin_users(id) ON DELETE SET NULL,
    
    INDEX idx_transaction_id (transaction_id),
    INDEX idx_user_id (user_id),
    INDEX idx_facility_id (facility_id),
    INDEX idx_type (type),
    INDEX idx_status (status),
    INDEX idx_payment_method (payment_method),
    INDEX idx_created_at (created_at)
);

-- ===================================================
-- 7. ANALYTICS DATA TABLE
-- ===================================================
CREATE TABLE analytics_data (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL,
    metric_type ENUM('daily_views', 'daily_users', 'daily_revenue', 'campaign_performance') NOT NULL,
    campaign_id INT,
    user_count INT DEFAULT 0,
    view_count INT DEFAULT 0,
    revenue DECIMAL(10, 2) DEFAULT 0.00,
    avg_completion_rate DECIMAL(5, 2) DEFAULT 0.00,
    avg_ctr DECIMAL(5, 2) DEFAULT 0.00,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (campaign_id) REFERENCES ad_campaigns(id) ON DELETE CASCADE,
    
    UNIQUE KEY unique_date_metric_campaign (date, metric_type, campaign_id),
    INDEX idx_date (date),
    INDEX idx_metric_type (metric_type),
    INDEX idx_campaign_id (campaign_id)
);

-- ===================================================
-- 8. SECURITY ALERTS TABLE
-- ===================================================
CREATE TABLE security_alerts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    alert_type ENUM('warning', 'error', 'info', 'critical') NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    user_id INT,
    ip_address VARCHAR(45),
    metadata JSON,
    status ENUM('pending', 'resolved', 'dismissed') DEFAULT 'pending',
    resolved_by INT,
    resolved_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (resolved_by) REFERENCES admin_users(id) ON DELETE SET NULL,
    
    INDEX idx_alert_type (alert_type),
    INDEX idx_status (status),
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at)
);

-- ===================================================
-- 9. BLOCKED USERS TABLE
-- ===================================================
CREATE TABLE blocked_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    reason TEXT NOT NULL,
    blocked_by INT NOT NULL,
    is_permanent BOOLEAN DEFAULT FALSE,
    unblock_date TIMESTAMP NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (blocked_by) REFERENCES admin_users(id) ON DELETE CASCADE,
    
    INDEX idx_user_id (user_id),
    INDEX idx_blocked_by (blocked_by),
    INDEX idx_is_permanent (is_permanent)
);

-- ===================================================
-- 10. SYSTEM SETTINGS TABLE
-- ===================================================
CREATE TABLE system_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type ENUM('string', 'integer', 'decimal', 'boolean', 'json') DEFAULT 'string',
    description TEXT,
    category VARCHAR(50),
    is_public BOOLEAN DEFAULT FALSE,
    updated_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL,
    
    INDEX idx_setting_key (setting_key),
    INDEX idx_category (category)
);

-- ===================================================
-- 11. REPORTS TABLE
-- ===================================================
CREATE TABLE reports (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    report_name VARCHAR(200) NOT NULL,
    report_type ENUM('overview', 'revenue', 'user_activity', 'ad_performance', 'financial') NOT NULL,
    file_path VARCHAR(1000),
    file_size BIGINT,
    status ENUM('generating', 'completed', 'failed') DEFAULT 'generating',
    parameters JSON,
    date_range_start DATE,
    date_range_end DATE,
    generated_by INT NOT NULL,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (generated_by) REFERENCES admin_users(id) ON DELETE CASCADE,
    
    INDEX idx_report_type (report_type),
    INDEX idx_status (status),
    INDEX idx_generated_by (generated_by),
    INDEX idx_generated_at (generated_at)
);

-- ===================================================
-- 12. NOTIFICATION PREFERENCES TABLE
-- ===================================================
CREATE TABLE notification_preferences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    admin_id INT NOT NULL,
    email_notifications BOOLEAN DEFAULT TRUE,
    security_alerts BOOLEAN DEFAULT TRUE,
    payment_notifications BOOLEAN DEFAULT TRUE,
    system_updates BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE CASCADE,
    
    UNIQUE KEY unique_admin_prefs (admin_id)
);

-- ===================================================
-- INSERT DEFAULT DATA
-- ===================================================

-- Insert default admin user (password: admin123 - change this!)
INSERT INTO admin_users (username, full_name, email, password_hash, role) VALUES 
('admin', 'System Administrator', 'admin@fad.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'super_admin');

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, description, category) VALUES 
('platform_name', 'FAD', 'string', 'Platform name', 'general'),
('platform_description', 'Followers Advertisement Platform', 'string', 'Platform description', 'general'),
('default_currency', 'NPR', 'string', 'Default currency', 'general'),
('timezone', 'Asia/Kathmandu', 'string', 'Default timezone', 'general'),
('daily_ad_limit', '20', 'integer', 'Maximum ads per user per day', 'security'),
('min_view_duration', '15', 'integer', 'Minimum viewing time in seconds', 'security'),
('cost_per_view', '1.00', 'decimal', 'Default cost per ad view', 'financial'),
('ip_tracking_enabled', 'true', 'boolean', 'Enable IP address tracking', 'security'),
('multiple_account_detection', 'true', 'boolean', 'Detect multiple accounts from same device', 'security'),
('api_rate_limit', '1000', 'integer', 'API requests per hour', 'system'),
('session_timeout', '30', 'integer', 'Session timeout in minutes', 'system'),
('backup_frequency', 'daily', 'string', 'Database backup frequency', 'system');
('platform_logo', '', 'string', 'Logo of the platform', 'general'),
('database_type', 'mysql', 'string', 'Type of database used', 'system'),
('maintenance_mode', '0', 'boolean', 'Enable or disable maintenance mode', 'system'),
('debug_mode', '0', 'boolean', 'Enable or disable debug mode', 'system'),
('two_factor_auth', '0', 'boolean', 'Enable or disable two factor', 'security'),
('login_notification', '0', 'boolean', 'Enable or disable login notification', 'security');

-- Insert sample facility
INSERT INTO facilities (name, description, business_type, contact_person, email, phone, address) VALUES 
('HealthCare Plus', 'Leading healthcare provider', 'Healthcare', 'Dr. Smith', 'contact@healthcareplus.com', '+977-1-4444444', 'Kathmandu, Nepal'),
('City Medical Center', 'Modern medical facility', 'Healthcare', 'Dr. Johnson', 'info@citymedical.com', '+977-1-5555555', 'Lalitpur, Nepal'),
('Smile Dental Clinic', 'Professional dental care', 'Dental', 'Dr. Wilson', 'smile@dental.com', '+977-1-6666666', 'Bhaktapur, Nepal');

-- Insert sample test users
INSERT INTO users (name, email, phone, password_hash, is_verified, status, current_balance, total_earned, ads_watched_count) VALUES 
('Sahil Joshi', 's@email.com', '+977-9763601501', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', TRUE, 'active', 450.00, 2340.00, 234),
('Khagendra Joshi', 'joshikhagendra83@email.com', '+977-9868807315', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', TRUE, 'active', 280.00, 1890.00, 189),
('Sonim Shrestha', 'sonim@email.com', '+977-9876543212', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', FALSE, 'suspended', 120.00, 890.00, 89);

-- Insert sample ad campaigns
INSERT INTO ad_campaigns (facility_id, title, description, ad_type, content_url, budget, target_views, actual_views, status, created_by) VALUES 
(1, 'Health Supplement Campaign', 'Promote our new health supplements', 'video', '/uploads/health_supplement.mp4', 10000.00, 5000, 2000, 'active', 1),
(2, 'Add Clinic Promo', 'New clinic opening promotion', 'image', '/uploads/clinic_promo.jpg', 5000.00, 2500, 800, 'paused', 1),
(3, 'Dental Care Special', 'Special dental care packages', 'video', '/uploads/dental_care.mp4', 7500.00, 3000, 1500, 'completed', 1);

-- Insert sample transactions
INSERT INTO transactions (transaction_id, user_id, type, amount, payment_method, status, description) VALUES 
('TXN001', 1, 'payout', 450.00, 'esewa', 'completed', 'Monthly payout to Sahil Joshi'),
('TXN002', 2, 'payout', 280.00, 'bank_transfer', 'pending', 'Monthly payout to Khagendra Joshi'),
('TXN003', 3, 'payout', 120.00, 'esewa', 'failed', 'Monthly payout to Sonim Shrestha');

-- ===================================================
-- CREATE USEFUL VIEWS
-- ===================================================

-- User Dashboard Summary View
CREATE VIEW user_dashboard_summary AS
SELECT 
    u.id,
    u.name,
    u.email,
    u.current_balance,
    u.total_earned,
    u.ads_watched_count,
    u.status,
    COUNT(DISTINCT uav.id) as ads_watched_today,
    COALESCE(SUM(uav.earnings), 0) as earnings_today
FROM users u
LEFT JOIN user_ad_views uav ON u.id = uav.user_id AND uav.view_date = CURDATE()
GROUP BY u.id;

-- Admin Analytics Summary View
CREATE VIEW admin_analytics_summary AS
SELECT 
    DATE(created_at) as date,
    COUNT(DISTINCT user_id) as daily_active_users,
    COUNT(*) as total_views,
    SUM(earnings) as total_earnings,
    AVG(completion_percentage) as avg_completion_rate
FROM user_ad_views 
WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Campaign Performance View
CREATE VIEW campaign_performance AS
SELECT 
    ac.id,
    ac.title,
    ac.facility_id,
    f.name as facility_name,
    ac.budget,
    ac.spent_amount,
    ac.actual_views,
    ac.target_views,
    (ac.actual_views / NULLIF(ac.target_views, 0) * 100) as completion_percentage,
    COUNT(uav.id) as total_views,
    AVG(uav.completion_percentage) as avg_view_completion,
    SUM(uav.earnings) as total_paid_to_users
FROM ad_campaigns ac
LEFT JOIN facilities f ON ac.facility_id = f.id
LEFT JOIN user_ad_views uav ON ac.id = uav.campaign_id
WHERE ac.status = 'active'
GROUP BY ac.id;

-- ===================================================
-- SUCCESS MESSAGE
-- ===================================================
SELECT 'FAD Platform Database Created Successfully!' as message,
       'Database: fad_platform' as database_name,
       '14 tables created' as tables_count,
       'Default admin: admin@fad.com' as admin_login,
       'Sample data inserted' as data_status;