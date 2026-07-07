import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackToTop from './components/ui/BackToTop';
import ProtectedRoute from './components/ProtectedRoute';
import ChatAgent from './components/ChatAgent';
import ScrollToTop from './components/ScrollToTop';
import Accueil from './pages/Accueil';
import Indicateurs from './pages/Indicateurs';
import APropos from './pages/APropos';
import Geoportail from './pages/Geoportail';
import LDNBenin from './pages/LDNBenin';
import Dashboard from './pages/Dashboard';
import SuccessStories from './pages/SuccessStories';
import Resources from './pages/Resources';
import Apercu from './pages/Apercu';
import LdnDashboard from './pages/dashboard/LdnDashboard';
import PraisDashboard from './pages/dashboard/PraisDashboard';
import AdminLogin from './pages/admin/Login';
import AdminLayout from './pages/admin/Layout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminLayers from './pages/admin/Layers';
import AdminClips from './pages/admin/Clips';

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          {/* Public pages with Navbar + Footer */}
          <Route path="/" element={<PublicLayout><Accueil /></PublicLayout>} />
          <Route path="/ldn-benin" element={<PublicLayout><LDNBenin /></PublicLayout>} />
          <Route path="/dashboard" element={<PublicLayout><Dashboard /></PublicLayout>} />
          <Route path="/dashboard/ldn" element={<PublicLayout><LdnDashboard /></PublicLayout>} />
          <Route path="/dashboard/prais" element={<PublicLayout><PraisDashboard /></PublicLayout>} />
          <Route path="/success-stories" element={<PublicLayout><SuccessStories /></PublicLayout>} />
          <Route path="/resources" element={<PublicLayout><Resources /></PublicLayout>} />
          <Route path="/apercu" element={<PublicLayout><Apercu /></PublicLayout>} />

          {/* Kept for backwards compatibility */}
          <Route path="/indicateurs" element={<PublicLayout><Indicateurs /></PublicLayout>} />
          <Route path="/a-propos" element={<PublicLayout><APropos /></PublicLayout>} />

          {/* Geoportail — has its own Navbar */}
          <Route path="/geoportail" element={<Geoportail />} />

          {/* Admin Login — standalone */}
          <Route path="/admin/connexion" element={<AdminLogin />} />

          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="utilisateurs" element={<AdminUsers />} />
            <Route path="couches" element={<AdminLayers />} />
            <Route path="decoupages" element={<AdminClips />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Chat agent — always available */}
        <ChatAgent />
      </AuthProvider>
    </BrowserRouter>
  );
}