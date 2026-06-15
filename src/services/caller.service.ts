import { prisma } from '../lib/prisma.js';

// Add the type definition required by your assignment
export type CallerRecord = {
  id: number;
  name: string;
  email: string;
  phone: string;
  roleId: number;
  isActive: boolean;
  createdAt: Date;
};

// Update the function signature
export async function getCallerById(callerId: number): Promise<CallerRecord> {
  const caller = await prisma.caller.findUnique({
    where: { id: callerId },
  });
  
  if (!caller) {
    throw new Error('Caller not found');
  }
  
  // Return the caller casted to the required shape
  return caller as CallerRecord;
}