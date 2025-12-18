
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './store';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import VideoPlayer from './pages/VideoPlayer';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import RequestPage from './pages/RequestPage';
import SearchPage from './pages/SearchPage';
import ProfilePage from './pages/ProfilePage';
import LegalPage from './pages/LegalPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const AppRoutes = () => {
  const { currentUser, isAdmin } = useApp();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {!isAdminRoute && currentUser && <Navbar />}
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/auth" element={currentUser ? <Navigate to="/" /> : <LandingPage />} />
          
          {/* User Routes */}
          <Route path="/" element={currentUser ? <HomePage /> : <Navigate to="/auth" />} />
          <Route path="/movie/:id" element={currentUser ? <DetailPage /> : <Navigate to="/auth" />} />
          <Route path="/watch/:id" element={currentUser ? <VideoPlayer /> : <Navigate to="/auth" />} />
          <Route path="/search" element={currentUser ? <SearchPage /> : <Navigate to="/auth" />} />
          <Route path="/request" element={currentUser ? <RequestPage /> : <Navigate to="/auth" />} />
          <Route path="/profile" element={currentUser ? <ProfilePage /> : <Navigate to="/auth" />} />
          <Route path="/category/:cat" element={currentUser ? <HomePage /> : <Navigate to="/auth" />} />
          <Route path="/legal/:page" element={<LegalPage />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={isAdmin ? <Navigate to="/admin" /> : <AdminLogin />} />
          <Route path="/admin/*" element={isAdmin ? <AdminDashboard /> : <Navigate to="/admin/login" />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      {!isAdminRoute && currentUser && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  );
};

export default App;
