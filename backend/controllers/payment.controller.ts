import { Request, Response } from "express";
import { Database } from "../config/db";

export const getAllPayments = async (req: Request, res: Response) => {
  try {
    const payments = await Database.getAllPayments();
    res.json(payments);
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
