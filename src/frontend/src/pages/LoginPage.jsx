import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, GraduationCap, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../contexts/AuthContext";
import { useActor } from "../hooks/useActor";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { actor } = useActor();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      toast.error("Please enter username and password");
      return;
    }
    if (!actor) {
      toast.error("System not ready. Please wait a moment and try again.");
      return;
    }
    setIsLoading(true);
    try {
      const user = await login(actor, username.trim(), password.trim());
      toast.success(`Welcome back, ${user.username}!`);
      if (user.role === "faculty") {
        navigate({ to: "/my-profile" });
      } else {
        navigate({ to: "/faculties" });
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Invalid username or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel - branding */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background: "oklch(0.22 0.075 258)",
        }}
      >
        {/* Decorative background shapes */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 80%, oklch(0.78 0.15 65) 0%, transparent 50%), radial-gradient(circle at 80% 20%, oklch(0.45 0.12 258) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-5"
          style={{ background: "oklch(0.78 0.15 65)" }}
        />
        <div
          className="absolute -top-10 -right-10 w-60 h-60 rounded-full opacity-5"
          style={{ background: "oklch(0.78 0.15 65)" }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: "oklch(0.78 0.15 65)" }}
            >
              <GraduationCap
                className="w-7 h-7"
                style={{ color: "oklch(0.15 0.05 65)" }}
              />
            </div>
            <span className="text-2xl font-display font-bold text-white">
              FacultyMS
            </span>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1 className="text-4xl font-display font-bold text-white leading-tight mb-4">
              Faculty Management
              <br />
              <span style={{ color: "oklch(0.78 0.15 65)" }}>System</span>
            </h1>
            <p
              className="text-base leading-relaxed"
              style={{ color: "oklch(0.7 0.03 255)" }}
            >
              Streamline faculty administration with a comprehensive platform
              for managing profiles, qualifications, and institutional records.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            {[
              { label: "Faculty Profiles", value: "Complete" },
              { label: "Role-Based Access", value: "Secure" },
              { label: "Bank & Qualification", value: "Organized" },
              { label: "Admin Controls", value: "Powerful" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg p-4"
                style={{ background: "oklch(0.3 0.07 258)" }}
              >
                <div
                  className="text-sm font-semibold"
                  style={{ color: "oklch(0.78 0.15 65)" }}
                >
                  {item.value}
                </div>
                <div
                  className="text-xs mt-0.5"
                  style={{ color: "oklch(0.65 0.03 255)" }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div
          className="relative z-10 text-xs"
          style={{ color: "oklch(0.5 0.03 255)" }}
        >
          © {new Date().getFullYear()} Faculty Management System
        </div>
      </div>

      {/* Right panel - login form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ background: "oklch(0.28 0.09 258)" }}
            >
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-display font-bold">FacultyMS</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">
              Welcome back
            </h2>
            <p className="text-muted-foreground">
              Sign in to your account to continue
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-field-group">
              <Label htmlFor="username" className="text-sm font-medium">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                disabled={isLoading}
                className="h-11"
              />
            </div>

            <div className="form-field-group">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  disabled={isLoading}
                  className="h-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 font-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-8 p-4 rounded-lg border border-border bg-muted/50">
            <p className="text-xs text-muted-foreground font-medium mb-2">
              Demo Credentials
            </p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div>
                <span className="font-medium">Admin:</span> admin / admin123
              </div>
              <div>
                <span className="font-medium">Principal:</span> principal /
                principal123
              </div>
              <div>
                <span className="font-medium">Faculty:</span> faculty1 /
                faculty123
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
