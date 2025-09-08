import { Request, Response } from "express";
import { Database } from "../config/db";

export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const totalUsers = await Database.getTotalUsers();
    const activeAds = await Database.getActiveAds();
    const totalRevenue = await Database.getTotalRevenue();
    const adViewsToday = await Database.getAdViewsToday();
    const recentAds = await Database.getRecentAds();

    res.json({
      totalUsers,
      activeAds,
      totalRevenue,
      adViewsToday,
      recentAds,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getUserAnalytics = async (req: Request, res: Response) => {
  try {
    const userStats = await Database.getUserStats();

    res.json(userStats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};
