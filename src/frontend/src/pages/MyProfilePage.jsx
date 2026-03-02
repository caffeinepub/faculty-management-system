import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { toast } from "sonner";
import FacultyProfileForm from "../components/faculty/FacultyProfileForm";
import { useMyFaculty, useUpdateMyInfo } from "../hooks/useFaculty";

export default function MyProfilePage() {
  const { data: faculty, isLoading, error } = useMyFaculty();
  const updateMutation = useUpdateMyInfo();

  const handleSave = async (updatedFaculty) => {
    try {
      await updateMutation.mutateAsync(updatedFaculty);
      toast.success("Your profile has been updated");
    } catch (err) {
      console.error("Update failed:", err);
      toast.error(err?.message ?? "Failed to update your profile");
      throw err;
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-5">
        <Skeleton className="h-8 w-40" />
        <div className="space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-16 space-y-3">
          <p className="text-lg font-semibold text-destructive">
            Could not load your profile
          </p>
          <p className="text-sm text-muted-foreground">{error?.message}</p>
          <p className="text-sm text-muted-foreground">
            Your faculty profile may not be set up yet. Please contact your
            administrator.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-display font-bold">My Profile</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          View and update your personal information
        </p>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-lg p-6 shadow-card"
      >
        {faculty ? (
          <FacultyProfileForm
            initialData={faculty}
            onSave={handleSave}
            isSaving={updateMutation.isPending}
            canEdit={true}
          />
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p className="font-medium">No profile found</p>
            <p className="text-sm mt-1">
              Your faculty record has not been created yet. Contact admin.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
