import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Catalog from './pages/Catalog';
import Members from './pages/Members';
import Borrowing from './pages/Borrowing';
import Analytics from './pages/Analytics';
import Support from './pages/Support';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LibraryProvider } from './context/LibraryContext';
import { Loader2 } from 'lucide-react';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isReady } = useAuth();
  
  if (!isReady) {
    return (
      <div className="flex h-screen items-center justify-center bg-cream">
        <Loader2 className="h-8 w-8 animate-spin text-terracotta" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function AppContent() {
  const { isReady } = useAuth();

  if (!isReady) {
    return (
      <div className="flex h-screen items-center justify-center bg-cream">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-terracotta mx-auto mb-4" />
          <p className="text-sidebar font-medium font-display animate-pulse">Initializing Akili Library...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="catalog" element={<Catalog />} />
        <Route path="members" element={<Members />} />
        <Route path="borrowing" element={<Borrowing />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="support" element={<Support />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LibraryProvider>
        <Router>
          <AppContent />
        </Router>
      </LibraryProvider>
    </AuthProvider>
  );
}
