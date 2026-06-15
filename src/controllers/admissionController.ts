import type { Request, Response } from 'express';

export const createAdmission = (req: Request, res: Response) => {
  const { name, email, course } = req.body;

  if (!name || !email) {
    return res.status(400).json({ success: false, message: "Missing info" });
  }

  res.status(201).json({
    success: true,
    message: `Application for ${name} received!`,
    data: { name, email, course }
  });
};