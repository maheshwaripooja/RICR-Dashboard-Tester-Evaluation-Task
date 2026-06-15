import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import { createInteraction } from '../controllers/interaction.controller.js';
import { interactionService } from '../services/interaction.service.js';
import { Request, Response } from 'express';

// Mock the service module
jest.mock('../services/interaction.service.js');

describe('Interaction Controller', () => {
  let mockReq: any;
  let mockRes: any;

  beforeEach(() => {
    // We use 'as any' to bypass strict Express Response typing
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    mockReq = {
      body: {},
      user: { id: 1, email: 'test@test.com', userType: 1 },
    };
  });

  test('Missing studentId returns 400', async () => {
    mockReq.body = { statusId: 1, remarks: 'Good' };
    await createInteraction(mockReq as Request, mockRes as Response);
    
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ 
      success: false, 
      message: 'Student ID is required' 
    });
  });

  test('Missing statusId returns 400', async () => {
    mockReq.body = { studentId: 10, remarks: 'Good' };
    await createInteraction(mockReq as Request, mockRes as Response);
    
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ 
      success: false, 
      message: 'Status ID is required' 
    });
  });

  test('Missing remarks returns 400', async () => {
    mockReq.body = { studentId: 10, statusId: 1 };
    await createInteraction(mockReq as Request, mockRes as Response);
    
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ 
      success: false, 
      message: 'Remarks are required' 
    });
  });

  test('Valid input logs interaction', async () => {
    mockReq.body = { studentId: 10, statusId: 1, remarks: 'Nice' };
    
    // We use spyOn to override the mocked service function's behavior
    const serviceSpy = jest.spyOn(interactionService, 'createInteraction')
      .mockResolvedValue({ id: 1 } as any);

    await createInteraction(mockReq as Request, mockRes as Response);

    expect(mockRes.status).toHaveBeenCalledWith(201);
    expect(mockRes.json).toHaveBeenCalledWith({
      success: true,
      message: 'Interaction logged',
      data: { id: 1 }
    });
    expect(serviceSpy).toHaveBeenCalledWith(mockReq.body, 1);
  });

  test('Service failure returns 500', async () => {
    mockReq.body = { studentId: 10, statusId: 1, remarks: 'Nice' };
    
    jest.spyOn(interactionService, 'createInteraction')
      .mockRejectedValue(new Error('DB connection lost'));

    await createInteraction(mockReq as Request, mockRes as Response);

    expect(mockRes.status).toHaveBeenCalledWith(500);
    expect(mockRes.json).toHaveBeenCalledWith({
      success: false,
      message: 'DB connection lost'
    });
  });
});