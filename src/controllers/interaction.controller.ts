import { Request, Response } from 'express';
import { interactionService } from '../services/interaction.service.js';

export async function createInteraction(req: Request, res: Response) {
  const { studentId, statusId, remarks } = req.body;
  const userId = (req as any).user.id;

  if (!studentId) return res.status(400).json({ success: false, message: 'Student ID is required' });
  if (!statusId) return res.status(400).json({ success: false, message: 'Status ID is required' });
  if (!remarks) return res.status(400).json({ success: false, message: 'Remarks are required' });

  try {
    const result = await interactionService.createInteraction(req.body, userId);
    return res.status(201).json({ success: true, message: 'Interaction logged', data: result });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}