import React from 'react';
import Login from './components/Login';
import SuperAdminLayout from './components/SuperAdminLayout';
import AdminLayout from './components/AdminLayout';
import StaffLayout from './components/StaffLayout';
import OutletSelector from './components/OutletSelector';
import { SettingsProvider } from './contexts/SettingsContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { UserRole } from './types';

const AppContent: React.FC = () => {
  const { user, activeOutlet, switchOutlet } = useAuth();

  if (!user) {
    return <Login />;
  }

  // Super Admin Flow: Select Outlet first
  if (user.role === 'super_admin' && !activeOutlet) {
    return <OutletSelector />;
  }

  if (activeOutlet) {
      if (user.role === 'super_admin') {
         return <SuperAdminLayout onLogout={() => window.location.reload()} />;
      }
      if (user.role === 'staff') {
        return <StaffLayout onLogout={() => window.location.reload()} />;
      }
      if (user.role === 'admin') {
         return <AdminLayout onLogout={() => window.location.reload()} />;
      }
  }

  return <div className="flex items-center justify-center h-screen text-slate-500">Loading Configuration...</div>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
        <SettingsProvider>
            <AppContent />
        </SettingsProvider>
    </AuthProvider>
  );
};

export default App;