import { ViewTransition } from 'react';

const crossfade = { nav: 'nav', default: 'none' };

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <ViewTransition enter={crossfade} exit={crossfade} default="none">
      {children}
    </ViewTransition>
  );
};
