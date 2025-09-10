import { Request, Response } from "express";
import { Database } from "../config/db";
import path from "path";
import fs from "fs";
import { User } from "../types";

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await Database.getAllUsers();
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
