import { getPaginationMeta } from '../utils/pagination.util.js';

describe('getPaginationMeta', () => {
  test('1. Standard case: 100 total, page 1, limit 10', () => {
 
    const res = getPaginationMeta(100, 1, 10);
    expect(res).toEqual({ total: 100, totalPages: 10, currentPage: 1, limit: 10, hasNextPage: true, hasPrevPage: false });
  });

  test('2. Last page: 100 total, page 10, limit 10', () => {
    const res = getPaginationMeta(100, 10, 10);
    expect(res.hasNextPage).toBe(false);
    expect(res.hasPrevPage).toBe(true);
  });

  test('3. Middle page: 50 total, page 3, limit 5', () => {
    const res = getPaginationMeta(50, 3, 5);
    expect(res.hasNextPage).toBe(true);
    expect(res.hasPrevPage).toBe(true);
  });

  test('4. Partial last page: 23 total, page 3, limit 10', () => {
    const res = getPaginationMeta(23, 3, 10);
    expect(res.totalPages).toBe(3);
    expect(res.hasNextPage).toBe(false);
  });

  test('5. Single page: 5 total, page 1, limit 10', () => {
    const res = getPaginationMeta(5, 1, 10);
    expect(res.totalPages).toBe(1);
    expect(res.hasNextPage).toBe(false);
    expect(res.hasPrevPage).toBe(false);
  });

  test('6. Zero total records: total = 0', () => {
    const res = getPaginationMeta(0, 1, 10);
    expect(res.totalPages).toBe(0);
    expect(res.hasNextPage).toBe(false);
    expect(res.hasPrevPage).toBe(false);
  });
});