import { Request, Response } from "express";
import { Database } from "../config/db";

export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const totalUsers = await Database.getTotalUsers();
    const activeAds = await Database.getActiveAds();
    const totalRevenue = await Database.getTotalRevenue();
    const adViewsToday = await Database.getAdViewsToday();
    const recentAds = await Database.getRecentAds();

    const systemStatus = {
      mobileApp: "Online",
      backendAPI: "Not Made",
      paymentSystem: "Online",
      database: "Maintenance",
    };

    res.json({
      totalUsers,
      activeAds,
      totalRevenue,
      adViewsToday,
      recentAds,
      systemStatus,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};
