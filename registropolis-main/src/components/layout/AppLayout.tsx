import React from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AnimatedTransition from '../common/AnimatedTransition';
import FloatingNavHub from './FloatingNavHub';
import BuzzerBadge from './BuzzerBadge';
import NotificationBell from './NotificationBell';
import { NotificationProvider } from '@/context/NotificationContext';

interface AppLayoutProps {
  children: React.ReactNode;
  fullWidth?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  centered?: boolean;
  noAnimation?: boolean;
  withSidebar?: boolean;
}

const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  fullWidth = false,
  maxWidth = '2xl',
  centered = false,
  noAnimation = false,
  withSidebar = true,
}) => {
  const location = useLocation();
  const isHomepage = location.pathname === '/';

  const maxWidthClasses: Record<string, string> = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '2xl': 'max-w-screen-2xl',
    full: 'max-w-full',
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background w-full" data-testid="app-layout">
      <main
        className={[
          'flex-1 h-full overflow-hidden w-full',
          isHomepage ? 'overflow-y-auto max-w-full p-0' : '',
          !isHomepage && !fullWidth ? 'px-2 sm:px-4 lg:px-6' : '',
          !isHomepage && !fullWidth ? maxWidthClasses[maxWidth] : '',
          centered ? 'flex items-center justify-center' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {noAnimation ? (
          children
        ) : (
          <AnimatePresence mode="wait">
            <AnimatedTransition key={location.pathname}>
              {children}
            </AnimatedTransition>
          </AnimatePresence>
        )}
      </main>

      {withSidebar && <FloatingNavHub />}
      <NotificationBell />
      <BuzzerBadge />
    </div>
  );
};

const AppLayoutWithProvider: React.FC<AppLayoutProps> = (props) => (
  <NotificationProvider>
    <AppLayout {...props} />
  </NotificationProvider>
);

export default AppLayoutWithProvider;
