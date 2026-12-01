import { cacheLife } from 'next/cache';

export const currentMonth = async () => {
  'use cache';
  cacheLife('days');
  return new Date().toISOString().slice(0, 7);
};
