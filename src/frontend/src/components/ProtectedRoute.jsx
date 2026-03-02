import { useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import Layout from "./Layout";

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { isAuthenticated, isInitialized, isLoading, canManageFaculty } =
    useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isInitialized || isLoading) return;

    if (!isAuthenticated) {
      navigate({ to: "/login" });
      return;
    }

    if (requireAdmin && !canManageFaculty) {
      // Faculty trying to access admin-only route
      navigate({ to: "/my-profile" });
    }
  }, [
    isAuthenticated,
    isInitialized,
    isLoading,
    requireAdmin,
    canManageFaculty,
    navigate,
  ]);

  if (!isInitialized || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            className="w-8 h-8 animate-spin"
            style={{ color: "oklch(0.65 0.15 65)" }}
          />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (requireAdmin && !canManageFaculty) {
    return null;
  }

  return <Layout>{children}</Layout>;
}
