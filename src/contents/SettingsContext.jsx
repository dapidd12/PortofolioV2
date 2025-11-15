// src/contexts/SettingsContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { settingsService } from '../services/settingsService';

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({});
  const [maintenance, setMaintenance] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
    loadAnnouncements();
  }, []);

  const loadSettings = async () => {
    try {
      const [settingsData, maintenanceData] = await Promise.all([
        settingsService.getSettings(),
        settingsService.getMaintenanceStatus()
      ]);
      setSettings(settingsData);
      setMaintenance(maintenanceData);
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAnnouncements = async () => {
    try {
      const data = await settingsService.getAnnouncements();
      setAnnouncements(data);
    } catch (error) {
      console.error('Error loading announcements:', error);
    }
  };

  const updateSettings = async (newSettings) => {
    try {
      await settingsService.updateSettings(newSettings);
      setSettings(prev => ({ ...prev, ...newSettings }));
    } catch (error) {
      console.error('Error updating settings:', error);
      throw error;
    }
  };

  const updateMaintenance = async (maintenanceData) => {
    try {
      await settingsService.updateMaintenance(maintenanceData);
      setMaintenance(maintenanceData);
    } catch (error) {
      console.error('Error updating maintenance:', error);
      throw error;
    }
  };

  const value = {
    settings,
    maintenance,
    announcements,
    loading,
    updateSettings,
    updateMaintenance,
    refreshAnnouncements: loadAnnouncements
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};