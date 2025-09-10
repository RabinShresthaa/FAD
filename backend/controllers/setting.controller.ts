import { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { Database } from "../config/db";

export const updateGeneral = async (req: Request, res: Response) => {
  try {
    const { platform_name, platform_description, default_currency, timezone } =
      req.body;

    if (
      !platform_name ||
      !platform_description ||
      !default_currency ||
      !timezone
    ) {
      return res.status(400).json({
        success: false,
        message:
          "All fields (platform_name, platform_description, default_currency, timezone) are required",
      });
    }

    const settings: Record<string, string> = {
      platform_name,
      platform_description,
      default_currency,
      timezone,
    };

    if (req.file) {
      const oldLogoRow = (await Database.getSettings()).find(
        (s) => s.setting_key === "platform_logo"
      );

      if (oldLogoRow?.setting_value) {
        const oldFilePath = path.join(
          __dirname,
          "..",
          "uploads",
          oldLogoRow.setting_value
        );
        if (fs.existsSync(oldFilePath)) fs.unlinkSync(oldFilePath);
      }

      settings.platform_logo = path.join("uploads", req.file.filename);
    }

    await Database.updateSettings(settings, "general", req.user!.id);

    res.status(200).json({
      success: true,
      message: "General settings updated successfully",
    });
  } catch (error: any) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const { name, username, email, phone, bio } = req.body;

    if (!name || !username || !email || !phone || !bio) {
      return res.status(400).json({
        success: false,
        message: "All fields (name, username, email, phone, bio) are required",
      });
    }

    const user = await Database.getUserById(req.user!.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    let profile_picture = user.profile_picture;

    if (req.file) {
      if (user.profile_picture && fs.existsSync(user.profile_picture)) {
        fs.unlinkSync(user.profile_picture);
      }

      profile_picture = path.join(req.file.destination, req.file.filename);
    }

    console.log(name, username, email, phone, bio, profile_picture);

    const updated = await Database.updateUser(req.user!.id, {
      name,
      username,
      email,
      phone,
      bio,
      profile_picture,
    });

    if (!updated) {
      return res.status(400).json({ message: "Failed to update user" });
    }

    res.json({ message: "User updated successfully" });
  } catch (error: any) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

export const updateNotification = async (req: Request, res: Response) => {
  try {
    const {
      email_notifications,
      security_alerts,
      payment_notifications,
      system_updates,
    } = req.body;

    await Database.updateNotificationPreferences(
      req.user!.id,
      email_notifications,
      security_alerts,
      payment_notifications,
      system_updates
    );

    res.json({
      success: true,
      message: "Notification preferences updated successfully",
    });
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateSystem = async (req: Request, res: Response) => {
  try {
    const {
      database_type,
      backup_frequency,
      api_rate_limit,
      session_timeout,
      maintenance_mode,
      debug_mode,
    } = req.body;

    if (
      !database_type ||
      !backup_frequency ||
      !api_rate_limit ||
      !session_timeout ||
      !maintenance_mode ||
      !debug_mode
    ) {
      return res.status(400).json({
        success: false,
        message:
          "All fields ( database_type,backup_frequency,api_rate_limit,session_timeout,maintenance_mode,debug_mode) are required",
      });
    }

    const settings: Record<string, string> = {
      database_type,
      backup_frequency,
      api_rate_limit,
      session_timeout,
      maintenance_mode,
      debug_mode,
    };

    await Database.updateSettings(settings, "system", req.user!.id);

    res.status(200).json({
      success: true,
      message: "System settings updated successfully",
    });
  } catch (error: any) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

export const updateSecurity = async (req: Request, res: Response) => {
  try {
    const {
      daily_ad_limit,
      min_view_duration,
      multiple_account_detection,
      ip_tracking_enabled,
    } = req.body;

    const settings: Record<string, string> = {
      daily_ad_limit,
      min_view_duration,
      multiple_account_detection,
      ip_tracking_enabled,
    };

    await Database.updateSettings(settings, "security", req.user!.id);

    res.json({
      success: true,
      message: "Security updated successfully",
    });
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
