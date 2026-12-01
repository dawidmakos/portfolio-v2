import { ViewTransition } from 'react';

const direction = {
  'nav-forward': 'nav-forward',
  'nav-back': 'nav-back',
  default: 'none',
};

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <ViewTransition enter={direction} exit={direction} default="none">
      {children}
    </ViewTransition>
  );
};
