import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Public Dedicated Wedding Invitation
import PublicInvitationPage from './pages/PublicInvitationPage';

export default function App() {
  return (
    <Routes>
      {/* Dedicated Wedding Invitation Root */}
      <Route path="/" element={<PublicInvitationPage />} />

      {/* Optional Slug Alias */}
      <Route path="/invite/:slug" element={<PublicInvitationPage />} />

      {/* Fallback redirects any unknown route (including /admin) back to invitation */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
