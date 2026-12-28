import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import GaneshaMotif from '../motifs/GaneshaMotif';

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex flex-col items-center justify-center">
        <GaneshaMotif className="w-16 h-16 animate-pulse text-gold mb-2" color="#C5A15B" />
        <p className="text-xs font-cinzel font-semibold text-maroon">Verifying Admin Access...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
