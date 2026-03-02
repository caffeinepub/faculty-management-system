import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import AuthBridge from "./components/AuthBridge";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import DashboardPage from "./pages/DashboardPage";
import FacultyListPage from "./pages/FacultyListPage";
import FacultyProfilePage from "./pages/FacultyProfilePage";
import LoginPage from "./pages/LoginPage";
import MyProfilePage from "./pages/MyProfilePage";

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <AuthBridge>
      <Outlet />
    </AuthBridge>
  ),
});

// Login route
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

// Dashboard route
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  ),
});

// Faculty list route (admin/principal only)
const facultiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faculties",
  component: () => (
    <ProtectedRoute requireAdmin>
      <FacultyListPage />
    </ProtectedRoute>
  ),
});

// Faculty profile route (admin/principal)
const facultyProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faculty/$id",
  component: () => (
    <ProtectedRoute requireAdmin>
      <FacultyProfilePage />
    </ProtectedRoute>
  ),
});

// My Profile route (for faculty role)
const myProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/my-profile",
  component: () => (
    <ProtectedRoute>
      <MyProfilePage />
    </ProtectedRoute>
  ),
});

// Index redirect
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => {
    // Will redirect in component effect
    return <IndexRedirect />;
  },
});

function IndexRedirect() {
  const { isAuthenticated, isInitialized, isFaculty } = useAuth();

  if (!isInitialized) return null;

  if (!isAuthenticated) {
    window.location.replace("/login");
    return null;
  }

  if (isFaculty) {
    window.location.replace("/my-profile");
  } else {
    window.location.replace("/dashboard");
  }
  return null;
}

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  dashboardRoute,
  facultiesRoute,
  facultyProfileRoute,
  myProfileRoute,
]);

const router = createRouter({ routeTree });

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </AuthProvider>
  );
}
