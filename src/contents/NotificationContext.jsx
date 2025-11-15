import React, { createContext, useContext, useState } from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle } from 'lucide-react';

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = Date.now().toString();
    const newNotification = {
      id,
      ...notification,
      timestamp: new Date()
    };

    setNotifications(prev => [...prev, newNotification]);

    // Auto remove after 5 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const showSuccess = (message) => {
    addNotification({
      type: 'success',
      title: 'Sukses',
      message,
      icon: CheckCircle
    });
  };

  const showError = (message) => {
    addNotification({
      type: 'error',
      title: 'Error',
      message,
      icon: XCircle
    });
  };

  const showInfo = (message) => {
    addNotification({
      type: 'info',
      title: 'Info',
      message,
      icon: Info
    });
  };

  const showWarning = (message) => {
    addNotification({
      type: 'warning',
      title: 'Peringatan',
      message,
      icon: AlertTriangle
    });
  };

  const value = {
    notifications,
    addNotification,
    removeNotification,
    showSuccess,
    showError,
    showInfo,
    showWarning
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
}

function NotificationContainer() {
  const { notifications, removeNotification } = useContext(NotificationContext);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => {
        const Icon = notification.icon;
        const bgColor = {
          success: 'bg-green-500/10 border-green-500/30',
          error: 'bg-red-500/10 border-red-500/30',
          info: 'bg-blue-500/10 border-blue-500/30',
          warning: 'bg-yellow-500/10 border-yellow-500/30'
        }[notification.type];

        const textColor = {
          success: 'text-green-400',
          error: 'text-red-400',
          info: 'text-blue-400',
          warning: 'text-yellow-400'
        }[notification.type];

        return (
          <div
            key={notification.id}
            className={`p-4 rounded-lg border backdrop-blur-sm ${bgColor} animate-in slide-in-from-right-full duration-300`}
          >
            <div className="flex items-start space-x-3">
              <Icon className={`h-5 w-5 mt-0.5 flex-shrink-0 ${textColor}`} />
              <div className="flex-1">
                <h4 className={`text-sm font-medium ${textColor}`}>
                  {notification.title}
                </h4>
                <p className="text-sm text-gray-300 mt-1">
                  {notification.message}
                </p>
              </div>
              <button
                onClick={() => removeNotification(notification.id)}
                className="p-1 text-gray-400 hover:text-white transition-colors"
              >
                <XCircle className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};