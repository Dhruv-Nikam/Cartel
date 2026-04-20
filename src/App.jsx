import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SessionProvider } from './context/SessionContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import NewSession from './pages/NewSession';
import SessionRoom from './pages/SessionRoom';
import BillSummary from './pages/BillSummary';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SessionProvider>
          <Navbar />
          <Routes>
            {/* Public */}
            <Route path="/"     element={<Landing />} />
            <Route path="/auth" element={<AuthPage />} />

            {/* Protected */}
            <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            <Route path="/session/new" element={
              <ProtectedRoute><NewSession /></ProtectedRoute>
            } />
            <Route path="/session/:id" element={
              <ProtectedRoute><SessionRoom /></ProtectedRoute>
            } />
            <Route path="/session/:id/summary" element={
              <ProtectedRoute><BillSummary /></ProtectedRoute>
            } />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SessionProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
