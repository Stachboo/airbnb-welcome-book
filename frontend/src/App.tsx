import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { LandingPage } from '@/pages/LandingPage';
import { Login } from '@/pages/Login';
import { WelcomeBook } from '@/pages/WelcomeBook';
import { Admin } from '@/pages/Admin';
import { NotFound } from '@/pages/NotFound';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Landing Page Publique */}
      <Route path="/" element={<LandingPage />} />
      
      {/* Espace Voyageurs (protégé) */}
      <Route path="/login" element={<Login />} />
      <Route 
        path="/welcome" 
        element={
          <PrivateRoute>
            <WelcomeBook />
          </PrivateRoute>
        } 
      />
      
      {/* Admin */}
      <Route path="/admin" element={<Admin />} />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
