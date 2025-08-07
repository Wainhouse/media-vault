import { Request, Response } from "express";
import { handleLogin, handleRegister } from "../services/auth";

export async function register(req: Request, res: Response) {
  try {
    const token = await handleRegister(req.body);
    res.json({ token });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const token = await handleLogin(req.body);
    res.json({ token });
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
}
