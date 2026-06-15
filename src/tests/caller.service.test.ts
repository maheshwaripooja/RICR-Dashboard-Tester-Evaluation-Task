import { test, expect, jest } from '@jest/globals';
import { getCallerById } from '../services/caller.service.js';
import { prisma } from '../lib/prisma.js';

test('should return caller data when found', async () => {
  const mockCaller = { id: 1, name: 'John Doe' };

  // Instead of jest.mock, we "spy" on the findUnique method
  // This turns it into a mock function that we can control
  const findUniqueSpy = jest.spyOn(prisma.caller, 'findUnique').mockResolvedValue(mockCaller as any);

  const result = await getCallerById(1);

  expect(result).toEqual(mockCaller);
  
  // Verify it was called correctly
  expect(findUniqueSpy).toHaveBeenCalledWith({ where: { id: 1 } });
  
  // Clean up the spy
  findUniqueSpy.mockRestore();
});