import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { SidebarProvider } from "./context/SidebarContext";
import { ToastProvider } from "./context/ToastContext";
import ToastContainer from "./components/ui/ToastContainer";
import AppLayout from "./components/layout/AppLayout";
import AdminLoginPage from "./pages/AdminLoginPage";
import DashboardPage from "./pages/DashboardPage";
import GroupsPage from "./pages/GroupsPage";
import GroupDetailPage from "./pages/GroupDetailPage";
import TransactionsPage from "./pages/TransactionsPage";
import SettingsPage from "./pages/SettingsPage";
import LandingPage from "./pages/LandingPage";
import MemberLayout from "./pages/member/MemberLayout";
import MemberLoginPage from "./pages/member/MemberLoginPage";
import MemberDashboardPage from "./pages/member/MemberDashboardPage";
import MemberGroupsPage from "./pages/member/MemberGroupsPage";
import MemberGroupDetailPage from "./pages/member/MemberGroupDetailPage";
import MemberSavingsPage from "./pages/member/MemberSavingsPage";
import MemberProfilePage from "./pages/member/MemberProfilePage";
import { MemberAuthProvider, useMemberAuth } from "./context/MemberAuthContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const PAGE_TITLES: Record<string, string> = {
  "/": "Welcome",
  "/dashboard": "Dashboard",
  "/groups": "Groups",
  "/transactions": "Transactions",
  "/settings": "Settings",
  "/member/dashboard": "Member Dashboard",
  "/member/groups": "My Groups",
  "/member/savings": "Savings Goals",
  "/member/profile": "Profile",
};

function PageTitleUpdater() {
  const location = useLocation();
  useEffect(() => {
    const base = "TrustLedger";
    const page = PAGE_TITLES[location.pathname] || "TrustLedger";
    document.title = `${base} - ${page}`;
  }, [location.pathname]);
  return null;
}

// Admin route protection
function AdminProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

// Member route protection
function MemberProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useMemberAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AdminPublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <>
      <PageTitleUpdater />
      <Routes>
        {/* Landing Page - Public */}
        <Route path="/" element={<LandingPage />} />

        {/* Member Login - Public */}
        <Route path="/login" element={<MemberLoginPage />} />

        {/* Admin Login - Public */}
        <Route
          path="/admin/login"
          element={
            <AdminPublicRoute>
              <AdminLoginPage />
            </AdminPublicRoute>
          }
        />

        {/* Admin Routes - Protected */}
        <Route
          element={
            <AdminProtectedRoute>
              <SidebarProvider>
                <AppLayout />
              </SidebarProvider>
            </AdminProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/groups" element={<GroupsPage />} />
          <Route path="/groups/:id" element={<GroupDetailPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Member Routes - Protected */}
        <Route
          element={
            <MemberProtectedRoute>
              <MemberLayout />
            </MemberProtectedRoute>
          }
        >
          <Route path="/member/dashboard" element={<MemberDashboardPage />} />
          <Route path="/member/groups" element={<MemberGroupsPage />} />
          <Route
            path="/member/groups/:id"
            element={<MemberGroupDetailPage />}
          />
          <Route path="/member/savings" element={<MemberSavingsPage />} />
          <Route path="/member/profile" element={<MemberProfilePage />} />
        </Route>

        {/* 404 - Redirect to landing page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <MemberAuthProvider>
            <ToastProvider>
              <BrowserRouter>
                <AppRoutes />
                <ToastContainer />
              </BrowserRouter>
            </ToastProvider>
          </MemberAuthProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
