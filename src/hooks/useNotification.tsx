import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { NotificationItem } from '../components/ui/NotificationContainer';
import { NotificationType } from '../components/ui/Notification';

interface NotificationContextType {
  notifications: NotificationItem[];
  showNotification: (type: NotificationType, title: string, message?: string, duration?: number) => string;
  hideNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const showNotification = useCallback((
    type: NotificationType,
    title: string,
    message?: string,
    duration = 5000
  ): string => {
    const id = uuidv4();
    
    setNotifications(prev => [
      ...prev,
      { id, type, title, message, duration }
    ]);
    
    return id;
  }, []);

  const hideNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        showNotification,
        hideNotification,
        clearAllNotifications
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  
  return context;
};

// Convenience hooks for specific notification types
export const useSuccessNotification = () => {
  const { showNotification } = useNotification();
  return useCallback(
    (title: string, message?: string, duration?: number) => 
      showNotification('success', title, message, duration),
    [showNotification]
  );
};

export const useErrorNotification = () => {
  const { showNotification } = useNotification();
  return useCallback(
    (title: string, message?: string, duration?: number) => 
      showNotification('error', title, message, duration),
    [showNotification]
  );
};

export const useInfoNotification = () => {
  const { showNotification } = useNotification();
  return useCallback(
    (title: string, message?: string, duration?: number) => 
      showNotification('info', title, message, duration),
    [showNotification]
  );
};

export const useWarningNotification = () => {
  const { showNotification } = useNotification();
  return useCallback(
    (title: string, message?: string, duration?: number) => 
      showNotification('warning', title, message, duration),
    [showNotification]
  );
};

