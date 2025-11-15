// src/pages/Admin.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../components/Admin/AdminLayout';
import AdminLogin from '../components/Admin/AdminLogin';
import Dashboard from '../components/Admin/Dashboard';
import AnnouncementsManager from '../components/Admin/AnnouncementsManager';
import BlogManager from '../components/Admin/BlogManager';
import SettingsManager from '../components/Admin/SettingsManager';
import MaintenanceManager from '../components/Admin/MaintenanceManager';
import { useAuth } from '../contexts/AuthContext';

export default function Admin() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/announcements" element={<AnnouncementsManager />} />
        <Route path="/blog" element={<BlogManager />} />
        <Route path="/settings" element={<SettingsManager />} />
        <Route path="/maintenance" element={<MaintenanceManager />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminLayout>
  );
}