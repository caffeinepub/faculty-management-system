import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useRouterState } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";
import {
  Bell,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  UserCircle,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../contexts/AuthContext";
import { useActor } from "../hooks/useActor";

function SidebarNavItem({ to, icon: Icon, label, onClick }) {
  const router = useRouterState();
  const currentPath = router.location.pathname;
  const isActive =
    currentPath === to || (to !== "/" && currentPath.startsWith(to));

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`sidebar-nav-item w-full text-left ${isActive ? "active" : ""}`}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <Link to={to} className={`sidebar-nav-item ${isActive ? "active" : ""}`}>
      <Icon className="w-4 h-4 shrink-0" />
      <span>{label}</span>
      {isActive && <ChevronRight className="w-3 h-3 ml-auto opacity-60" />}
    </Link>
  );
}

function SidebarContent({ onClose }) {
  const { currentUser, logout, canManageFaculty, isFaculty } = useAuth();
  const { actor } = useActor();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout(actor);
      toast.success("Logged out successfully");
      navigate({ to: "/login" });
    } catch (err) {
      console.error("Logout failed:", err);
      navigate({ to: "/login" });
    }
  };

  const initials = currentUser?.username
    ? currentUser.username.slice(0, 2).toUpperCase()
    : "??";

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "oklch(0.78 0.15 65)" }}
          >
            <GraduationCap
              className="w-5 h-5"
              style={{ color: "oklch(0.15 0.05 65)" }}
            />
          </div>
          <div>
            <div className="text-sm font-display font-bold text-white leading-none">
              FacultyMS
            </div>
            <div
              className="text-xs mt-0.5"
              style={{ color: "oklch(0.6 0.03 255)" }}
            >
              Management System
            </div>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden text-white/60 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <Separator style={{ borderColor: "oklch(0.32 0.07 258)" }} />

      {/* User info */}
      <div className="px-4 py-4">
        <div
          className="flex items-center gap-3 p-3 rounded-lg"
          style={{ background: "oklch(0.3 0.07 258)" }}
        >
          <Avatar className="h-8 w-8">
            <AvatarFallback
              className="text-xs font-semibold"
              style={{
                background: "oklch(0.78 0.15 65)",
                color: "oklch(0.15 0.05 65)",
              }}
            >
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="text-sm font-medium text-white truncate">
              {currentUser?.username ?? "User"}
            </div>
            <div
              className="text-xs capitalize truncate"
              style={{ color: "oklch(0.65 0.03 255)" }}
            >
              {currentUser?.role ?? ""}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        <div
          className="text-xs font-semibold px-3 py-2 uppercase tracking-wider"
          style={{ color: "oklch(0.5 0.04 255)" }}
        >
          Navigation
        </div>

        <SidebarNavItem
          to="/dashboard"
          icon={LayoutDashboard}
          label="Dashboard"
        />

        {canManageFaculty && (
          <SidebarNavItem to="/faculties" icon={Users} label="Faculty List" />
        )}

        {isFaculty && (
          <SidebarNavItem
            to="/my-profile"
            icon={UserCircle}
            label="My Profile"
          />
        )}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-4">
        <Separator
          className="mb-3"
          style={{ borderColor: "oklch(0.32 0.07 258)" }}
        />
        <SidebarNavItem icon={LogOut} label="Logout" onClick={handleLogout} />
      </div>
    </div>
  );
}

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex lg:flex-col w-64 shrink-0 shadow-sidebar"
        style={{ background: "oklch(0.22 0.075 258)" }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed left-0 top-0 bottom-0 z-50 w-72 lg:hidden flex flex-col shadow-sidebar"
              style={{ background: "oklch(0.22 0.075 258)" }}
              initial={{ x: -288 }}
              animate={{ x: 0 }}
              exit={{ x: -288 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
            >
              <SidebarContent onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-14 border-b border-border bg-card flex items-center px-4 gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-1.5 rounded-md hover:bg-muted transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Bell className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
