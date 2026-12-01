'use client';

import { usePathname } from 'next/navigation';

export const RequestedPath = () => {
  const pathname = usePathname();
  try {
    return decodeURI(pathname);
  } catch {
    return pathname;
  }
};
