import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import DonorDashboard from './pages/DonorDashboard';
import BloodStock from './pages/BloodStock';
import PatientDashboard from './pages/PatientDashboard';
import RequestManagement from './pages/RequestManagement';

// Placeholder components for other pages
const Placeholder = ({ title }) => (
  <div className="card text-center py-20">
    <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
    <p className="text-slate-400">This feature is coming soon in the full implementation.</p>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route element={<DashboardLayout />}>
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/stock" element={<BloodStock />} />
          <Route path="/admin/requests" element={<RequestManagement />} />
          <Route path="/admin/donations" element={<Placeholder title="Donation Records" />} />
          
          {/* Donor Routes */}
          <Route path="/donor/dashboard" element={<DonorDashboard />} />
          <Route path="/donor/history" element={<Placeholder title="Donation History" />} />
          
          {/* Patient Routes */}
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          <Route path="/patient/requests" element={<Placeholder title="My Requests" />} />
          
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
