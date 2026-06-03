import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { toast } from 'sonner';

export type NotificationType = 'message' | 'marketplace' | 'job' | 'event';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  time: Date;
  read: boolean;
  avatar?: string;
}

interface NotificationContextType {
  notifications: AppNotification[];
  unreadCount: number;
  unreadMessages: number;
  addNotification: (n: Omit<AppNotification, 'id' | 'time' | 'read'>) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  dismiss: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  unreadCount: 0,
  unreadMessages: 0,
  addNotification: () => {},
  markRead: () => {},
  markAllRead: () => {},
  dismiss: () => {},
  clearAll: () => {},
});

export const useNotifications = () => useContext(NotificationContext);

const SIMULATED: Omit<AppNotification, 'id' | 'time' | 'read'>[] = [
  { type: 'message',     title: 'Alex Johnson',      body: 'Is the mountain bike still available?',      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop' },
  { type: 'marketplace', title: 'New listing nearby', body: 'Trek FX3 Disc — $650 · 0.4 mi away',         avatar: undefined },
  { type: 'message',     title: 'Tasty Bites',        body: 'Your order is out for delivery!',            avatar: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=100&auto=format&fit=crop' },
  { type: 'marketplace', title: 'Price drop alert',   body: 'Sony WH-1000XM5 dropped to $220',            avatar: undefined },
  { type: 'job',         title: 'New job match',      body: 'Senior Designer · Remote · Posted 5m ago',   avatar: undefined },
  { type: 'message',     title: 'Sarah Miller',       body: 'Hey, is the sofa still available?',          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop' },
  { type: 'event',       title: 'Weekend Market',     body: 'Starts in 2 hours · City Square Park',       avatar: undefined },
  { type: 'marketplace', title: 'Someone liked your listing', body: 'Your Vintage Camera listing got 3 new saves', avatar: undefined },
  { type: 'message',     title: 'Michael K. (Driver)', body: "I'm 2 minutes away. Come outside!",         avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop' },
  { type: 'job',         title: 'Application viewed', body: 'Acme Corp viewed your profile',             avatar: undefined },
];

let nextIdx = 0;

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addNotification = useCallback((n: Omit<AppNotification, 'id' | 'time' | 'read'>) => {
    const notification: AppNotification = {
      ...n,
      id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      time: new Date(),
      read: false,
    };
    setNotifications(prev => [notification, ...prev].slice(0, 50));

    const icon = n.type === 'message' ? '💬' : n.type === 'marketplace' ? '🛍️' : n.type === 'job' ? '💼' : '📅';
    toast(n.title, {
      description: n.body,
      icon,
      duration: 4000,
      position: 'top-right',
    });
  }, []);

  const scheduleNext = useCallback(() => {
    const delay = 18000 + Math.random() * 22000;
    timerRef.current = setTimeout(() => {
      const template = SIMULATED[nextIdx % SIMULATED.length];
      nextIdx++;
      addNotification(template);
      scheduleNext();
    }, delay);
  }, [addNotification]);

  useEffect(() => {
    const seed = setTimeout(() => {
      addNotification(SIMULATED[0]);
      nextIdx = 1;
      scheduleNext();
    }, 8000);
    return () => {
      clearTimeout(seed);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [addNotification, scheduleNext]);

  const markRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const dismiss = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearAll = useCallback(() => setNotifications([]), []);

  const unreadCount = notifications.filter(n => !n.read).length;
  const unreadMessages = notifications.filter(n => !n.read && n.type === 'message').length;

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, unreadMessages, addNotification, markRead, markAllRead, dismiss, clearAll }}>
      {children}
    </NotificationContext.Provider>
  );
};
