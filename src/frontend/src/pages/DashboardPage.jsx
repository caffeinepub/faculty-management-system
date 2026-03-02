import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Award,
  BookOpen,
  Building2,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { useAllFaculties } from "../hooks/useFaculty";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function StatCard({ icon: Icon, label, value, color, loading }) {
  return (
    <motion.div variants={itemVariants}>
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${color}22`, color }}
            >
              <Icon className="w-6 h-6" />
            </div>
            <div>
              {loading ? (
                <Skeleton className="h-7 w-16 mb-1" />
              ) : (
                <div className="text-2xl font-display font-bold">{value}</div>
              )}
              <div className="text-sm text-muted-foreground">{label}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { currentUser, canManageFaculty, isFaculty } = useAuth();
  const { data: faculties = [], isLoading } = useAllFaculties();

  const deptCounts = faculties.reduce((acc, f) => {
    const dept = f.department || "Unknown";
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  const topDepts = Object.entries(deptCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const roleLabel =
    currentUser?.role === "admin"
      ? "Administrator"
      : currentUser?.role === "principal"
        ? "Principal"
        : "Faculty Member";

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Dashboard
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Welcome back,{" "}
              <span className="font-medium text-foreground">
                {currentUser?.username}
              </span>
            </p>
          </div>
          <Badge variant="secondary" className="capitalize">
            {roleLabel}
          </Badge>
        </div>
      </motion.div>

      {/* Stats */}
      {canManageFaculty && (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <StatCard
            icon={Users}
            label="Total Faculty"
            value={faculties.length}
            color="oklch(0.45 0.14 258)"
            loading={isLoading}
          />
          <StatCard
            icon={Building2}
            label="Departments"
            value={Object.keys(deptCounts).length}
            color="oklch(0.65 0.15 65)"
            loading={isLoading}
          />
          <StatCard
            icon={Award}
            label="With Ph.D"
            value={
              faculties.filter((f) =>
                f.qualifications?.some((q) =>
                  q.qualification_name?.toLowerCase().includes("ph.d"),
                ),
              ).length
            }
            color="oklch(0.55 0.14 160)"
            loading={isLoading}
          />
        </motion.div>
      )}

      {/* Quick info for faculty */}
      {isFaculty && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <UserCheck
                  className="w-5 h-5"
                  style={{ color: "oklch(0.65 0.15 65)" }}
                />
                Your Account
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold"
                  style={{ background: "oklch(0.28 0.09 258)", color: "white" }}
                >
                  {currentUser?.username?.slice(0, 2).toUpperCase() ?? "??"}
                </div>
                <div>
                  <div className="font-semibold">{currentUser?.username}</div>
                  <div className="text-sm text-muted-foreground capitalize">
                    {currentUser?.role}
                  </div>
                  <Badge variant="outline" className="mt-1 text-xs capitalize">
                    {currentUser?.faculty_id
                      ? `ID: ${currentUser.faculty_id}`
                      : "Faculty"}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Navigate to <strong>My Profile</strong> from the sidebar to view
                and update your information.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Department breakdown */}
      {canManageFaculty && topDepts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <TrendingUp
                  className="w-5 h-5"
                  style={{ color: "oklch(0.65 0.15 65)" }}
                />
                Faculty by Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {isLoading
                  ? ["s1", "s2", "s3", "s4"].map((k) => (
                      <div key={k} className="flex items-center gap-3">
                        <Skeleton className="h-4 flex-1" />
                        <Skeleton className="h-4 w-8" />
                      </div>
                    ))
                  : topDepts.map(([dept, count]) => {
                      const pct = Math.round((count / faculties.length) * 100);
                      return (
                        <div key={dept}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">{dept}</span>
                            <span className="text-sm text-muted-foreground">
                              {count} ({pct}%)
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: "oklch(0.45 0.14 258)" }}
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{
                                duration: 0.8,
                                delay: 0.1,
                                ease: "easeOut",
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Recent faculty */}
      {canManageFaculty && faculties.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <BookOpen
                  className="w-5 h-5"
                  style={{ color: "oklch(0.65 0.15 65)" }}
                />
                Recent Faculty Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {isLoading
                  ? ["s1", "s2", "s3"].map((k) => (
                      <div key={k} className="flex items-center gap-3 p-3">
                        <Skeleton className="h-9 w-9 rounded-full" />
                        <div className="space-y-1 flex-1">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-24" />
                        </div>
                      </div>
                    ))
                  : faculties.slice(0, 5).map((faculty) => (
                      <div
                        key={faculty.id}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold shrink-0"
                          style={{
                            background: "oklch(0.93 0.015 255)",
                            color: "oklch(0.28 0.09 258)",
                          }}
                        >
                          {(faculty.first_name?.[0] ?? "?").toUpperCase()}
                          {(faculty.last_name?.[0] ?? "").toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">
                            {faculty.first_name} {faculty.last_name}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {faculty.department} • {faculty.id}
                          </div>
                        </div>
                      </div>
                    ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
