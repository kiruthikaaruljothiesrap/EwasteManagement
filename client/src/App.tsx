import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { UserDashboard } from './pages/UserDashboard';
import { VendorDashboard } from './pages/VendorDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { AddEwastePage } from './pages/AddEwastePage';
import { MyEwastePage } from './pages/MyEwastePage';
import { NearbyVendorsPage } from './pages/NearbyVendorsPage';
import { NearbyEwastePage } from './pages/NearbyEwastePage';
import { VendorProcessingPage } from './pages/VendorProcessingPage';
import { VendorsManagement } from './pages/VendorsManagement';
import { CalculatorPage } from './pages/CalculatorPage';
import { AwarenessPage } from './pages/AwarenessPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ImpactDashboard } from './pages/ImpactDashboard';
import { CommunityPage } from './pages/CommunityPage';
import { MessagesPage } from './pages/MessagesPage';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; requiredRole?: 'USER' | 'VENDOR' | 'ADMIN' }> = ({
  children,
  requiredRole,
}) => {
  const { role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-eco-500 border-t-transparent mx-auto"></div>
          <p className="text-slate-400 text-sm">Loading EcoLoop...</p>
        </div>
      </div>
    );
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to={role === 'ADMIN' ? '/admin' : role === 'VENDOR' ? '/vendor' : '/dashboard'} replace />;
  }

  return <>{children}</>;
};

// Main App Component
const AppContent: React.FC = () => {
  const { role } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="min-h-[calc(100vh-200px)]">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/awareness" element={<AwarenessPage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />

          {/* User Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredRole="USER">
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-ewaste"
            element={
              <ProtectedRoute requiredRole="USER">
                <AddEwastePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-ewaste"
            element={
              <ProtectedRoute requiredRole="USER">
                <MyEwastePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/nearby-vendors"
            element={
              <ProtectedRoute requiredRole="USER">
                <NearbyVendorsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/certificates"
            element={
              <ProtectedRoute requiredRole="USER">
                <CertificatesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/impact"
            element={
              <ProtectedRoute requiredRole="USER">
                <ImpactDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/messages"
            element={
              <ProtectedRoute>
                <MessagesPage />
              </ProtectedRoute>
            }
          />

          {/* Vendor Routes */}
          <Route
            path="/vendor"
            element={
              <ProtectedRoute requiredRole="VENDOR">
                <VendorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendor/nearby-ewaste"
            element={
              <ProtectedRoute requiredRole="VENDOR">
                <NearbyEwastePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendor/processing"
            element={
              <ProtectedRoute requiredRole="VENDOR">
                <VendorProcessingPage />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/vendors"
            element={
              <ProtectedRoute requiredRole="ADMIN">
                <VendorsManagement />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
