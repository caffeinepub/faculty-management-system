import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams, useSearch } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import FacultyProfileForm from "../components/faculty/FacultyProfileForm";
import { useAuth } from "../contexts/AuthContext";
import { useFaculty, useUpdateFaculty } from "../hooks/useFaculty";

export default function FacultyProfilePage() {
  const { id } = useParams({ from: "/faculty/$id" });
  const search = useSearch({ from: "/faculty/$id" });
  const navigate = useNavigate();
  const { canManageFaculty } = useAuth();

  const { data: faculty, isLoading, error } = useFaculty(id);
  const updateMutation = useUpdateFaculty();

  const handleSave = async (updatedFaculty) => {
    try {
      await updateMutation.mutateAsync(updatedFaculty);
      toast.success("Faculty profile updated successfully");
    } catch (err) {
      console.error("Update failed:", err);
      toast.error(err?.message ?? "Failed to update faculty profile");
      throw err;
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-5">
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-20" />
          <Skeleton className="h-7 w-48" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (error || !faculty) {
    return (
      <div className="p-6">
        <div className="text-center py-16 space-y-3">
          <p className="text-lg font-semibold text-destructive">
            Faculty not found
          </p>
          <p className="text-sm text-muted-foreground">
            {error?.message ?? "The faculty record could not be loaded."}
          </p>
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/faculties" })}
          >
            Back to Faculty List
          </Button>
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
        className="flex items-center gap-3"
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: "/faculties" })}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <div>
          <h1 className="text-xl font-display font-bold">Faculty Profile</h1>
          <p className="text-xs text-muted-foreground">
            {faculty.first_name} {faculty.last_name} • {faculty.id}
          </p>
        </div>
      </motion.div>

      {/* Profile form */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-lg p-6 shadow-card"
      >
        <FacultyProfileForm
          initialData={faculty}
          onSave={handleSave}
          isSaving={updateMutation.isPending}
          canEdit={canManageFaculty}
          startInEditMode={!!search?.edit}
        />
      </motion.div>
    </div>
  );
}
