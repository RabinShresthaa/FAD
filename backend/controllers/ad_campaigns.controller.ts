import { Request, Response } from "express";
import path from "path";
import { Database } from "../config/db";
import fs from "fs";

export const getAllAds = async (req: Request, res: Response) => {
  try {
    const ads = await Database.getAllAds();
    res.status(200).json(ads);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const createAd = async (req: Request, res: Response) => {
  try {
    const { facility_name, title, ad_type, budget, target_views } = req.body;

    const facilityId = await Database.createFacility(facility_name);

    let content_url: string | undefined;
    let file_size: number | undefined;
    if (req.file) {
      content_url = path.join(req.file.destination, req.file.filename);
      file_size = req.file.size;
    }

    const adId = await Database.createAdCampaign({
      facility_id: facilityId,
      title: title,
      ad_type,
      content_url,
      file_size,
      budget: parseFloat(budget),
      target_views: target_views ? parseInt(target_views) : undefined,
    });

    res.status(201).json({
      success: true,
      message: "Facility and Ad Campaign created successfully",
      facilityId,
      adId,
    });
  } catch (error: any) {
    console.error(error);
    res.json({ success: false, message: "Server error", error: error.message });
  }
};

export const createAdViewRecord = async (req: Request, res: Response) => {
  const {
    user_id,
    campaign_id,
    view_duration,
    full_duration,
    device_type,
    ip_address,
    completion_percentage,
    quality_watched,
    is_completed,
  } = req.body;

  if (
    !user_id ||
    !campaign_id ||
    view_duration == null ||
    full_duration == null
  ) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  try {
    const result = await Database.recordAdView({
      user_id,
      campaign_id,
      view_duration,
      full_duration,
      device_type,
      ip_address,
      completion_percentage,
      quality_watched,
      is_completed,
    });
    res.json({ success: true, message: "Ad view recorded", ...result });
  } catch (err: any) {
    console.error(err);
    res.json({ success: false, message: "Server error", error: err.message });
  }
};

export const updateAd = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, ad_type, budget, target_views, status } = req.body;

    const ad = await Database.getAdById(parseInt(id));
    if (!ad) {
      return res.status(404).json({ message: "Ad not found" });
    }

    let content_url = ad.content_url;
    let file_size = ad.file_size;

    if (req.file) {
      if (ad.content_url && fs.existsSync(ad.content_url)) {
        fs.unlinkSync(ad.content_url);
      }

      content_url = path.join(req.file.destination, req.file.filename);
      file_size = req.file.size;
    }

    const updated = await Database.updateAd(parseInt(id), {
      title,
      ad_type,
      budget: budget ? parseFloat(budget) : ad.budget,
      target_views: target_views ? parseInt(target_views) : ad.target_views,
      status: status || ad.status,
      content_url,
      file_size,
    });

    if (!updated) {
      return res.status(400).json({ message: "Failed to update ad" });
    }

    res.json({ message: "Ad updated successfully" });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateAdStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["active", "paused", "completed", "draft"].includes(status)) {
      return res.json({ message: "Invalid status value" });
    }

    const updated = await Database.updateAdStatus(parseInt(id), status);

    if (!updated) {
      return res.json({ message: "Ad not found" });
    }

    res.json({ success: true, message: "Ad status updated successfully" });
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deleteAd = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const ad = await Database.getAdById(parseInt(id));
    if (!ad) {
      return res.json({ message: "Ad not found" });
    }

    if (ad.content_url && fs.existsSync(ad.content_url)) {
      try {
        fs.unlinkSync(ad.content_url);
      } catch (err) {
        console.error("Failed to delete file:", err);
      }
    }

    const deleted = await Database.deleteAd(parseInt(id));
    if (!deleted) {
      return res.json({ message: "Failed to delete ad from DB" });
    }

    res.json({ success: true, message: "Ad and file deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
