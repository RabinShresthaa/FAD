import { Request, Response } from "express";
import { Database } from "../config/db";

export const getUser = async (req: Request, res: Response) => {
  try {
    const users = await Database.getUserById(req.user!.id);
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await Database.getAllUsers();
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
