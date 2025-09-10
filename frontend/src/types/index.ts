export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  password_hash: string;
  is_verified: number;
  is_email_verified: number;
  verification_code: string | null;
  verification_expires_at: string | null;
  reset_token: string | null;
  reset_token_expires_at: string | null;
  status: 'active' | 'pending' | 'suspended';
  current_balance: string;
  total_earned: string;
  ads_watched_count: number;
  last_active_at: string | null;
  ip_address: string | null;
  device_fingerprint: string | null;
  profile_picture: string | null;
  bio: string | null;
  date_of_birth: string | null;
  gender: string | null;
  location: string | null;
  created_at: string;
  updated_at: string;
  role: 'user' | 'admin';
}

export interface Ad {
  id: number;
  facility_id: number;
  title: string;
  description: string;
  ad_type: 'image' | 'video';
  content_url: string;
  thumbnail_url: string | null;
  file_size: number | null;
  duration: number | null;
  dimensions: string | null;
  budget: string;
  spent_amount: string;
  cost_per_view: string;
  target_views: string;
  actual_views: number;
  click_through_rate: string;
  completion_rate: string;
  status: 'active' | 'paused' | 'completed' | 'draft';
  start_date: string | null;
  end_date: string | null;
  created_by: number;
  created_at: string;
  updated_at: string;
  facility_name: string;
}

export interface ViewAdType {
  user_id: number;
  campaign_id?: number;
  view_duration: number;
  full_duration: number;
  completion_percentage: number;
  quality_watched: string | null;
  device_type: 'mobile' | 'desktop';
  ip_address: string;
  is_completed: boolean;
}

export interface DashboardData {
  totalUsers: number;
  activeAds: number;
  totalRevenue: string;
  adViewsToday: number;
  recentAds: Ad[];
}

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  totalPayouts: number;
}

export interface Analytics {
  stats: {
    totalViews: number;
    activeUsers: number;
    revenueGenerated: string;
    avgCTR: string;
  };
  weeklyEngagement: {
    date: string;
    day: string;
    total_views: number;
    active_users: number;
  }[];
  topAds: {
    title: string;
    views: number;
    ctr: string;
    revenue: string;
  }[];
  recentAds: Ad[];
  revenueBreakdown: {
    revenueFromFacilities: string;
    paidToUsers: number;
    netProfit: number;
  };
}
