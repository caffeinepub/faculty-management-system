import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DEPARTMENTS, ROLES } from "../../constants/dropdowns";
import { useCreateFaculty } from "../../hooks/useFaculty";
import { emptyFaculty } from "../../utils/facultyDefaults";

export default function CreateFacultyDialog({ open, onOpenChange }) {
  const createMutation = useCreateFaculty();

  const getInitialForm = () => ({
    faculty: emptyFaculty(),
    username: "",
    password: "",
    confirmPassword: "",
    role: "faculty",
  });

  const [form, setForm] = useState(getInitialForm);

  const setFaculty = (f) => setForm((prev) => ({ ...prev, faculty: f }));
  const setField = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));
  const setFacultyField = (k, v) => setFaculty({ ...form.faculty, [k]: v });

  const handleClose = (open) => {
    if (!open) {
      setForm(getInitialForm());
    }
    onOpenChange(open);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!form.faculty.id?.trim()) return toast.error("Faculty ID is required");
    if (!form.faculty.first_name?.trim())
      return toast.error("First name is required");
    if (!form.faculty.last_name?.trim())
      return toast.error("Last name is required");
    if (!form.faculty.department?.trim())
      return toast.error("Department is required");
    if (!form.username?.trim()) return toast.error("Username is required");
    if (!form.password?.trim()) return toast.error("Password is required");
    if (form.password !== form.confirmPassword)
      return toast.error("Passwords do not match");
    if (form.password.length < 6)
      return toast.error("Password must be at least 6 characters");

    const credential = {
      faculty_id: form.faculty.id,
      username: form.username.trim(),
      password: form.password,
      role: form.role,
    };

    try {
      await createMutation.mutateAsync({ faculty: form.faculty, credential });
      toast.success(
        `Faculty "${form.faculty.first_name} ${form.faculty.last_name}" created successfully`,
      );
      handleClose(false);
    } catch (err) {
      console.error("Create failed:", err);
      toast.error(
        err?.message ?? "Failed to create faculty. Please try again.",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            Add New Faculty
          </DialogTitle>
          <DialogDescription>
            Create a new faculty record and login credentials.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-2">
          {/* Basic Info */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Basic Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-field-group">
                <Label htmlFor="new-id">Faculty ID *</Label>
                <Input
                  id="new-id"
                  value={form.faculty.id}
                  onChange={(e) => setFacultyField("id", e.target.value)}
                  placeholder="e.g., FAC001"
                  required
                />
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-dept">Department *</Label>
                <Select
                  value={form.faculty.department}
                  onValueChange={(v) => setFacultyField("department", v)}
                >
                  <SelectTrigger id="new-dept">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-firstname">First Name *</Label>
                <Input
                  id="new-firstname"
                  value={form.faculty.first_name}
                  onChange={(e) =>
                    setFacultyField("first_name", e.target.value)
                  }
                  placeholder="First name"
                  required
                />
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-lastname">Last Name *</Label>
                <Input
                  id="new-lastname"
                  value={form.faculty.last_name}
                  onChange={(e) => setFacultyField("last_name", e.target.value)}
                  placeholder="Last name"
                  required
                />
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-dob">Date of Birth</Label>
                <Input
                  id="new-dob"
                  type="date"
                  value={form.faculty.dob}
                  onChange={(e) => setFacultyField("dob", e.target.value)}
                />
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-email">Email Address</Label>
                <Input
                  id="new-email"
                  type="email"
                  value={form.faculty.contact_details?.personal_email ?? ""}
                  onChange={(e) =>
                    setFaculty({
                      ...form.faculty,
                      contact_details: {
                        ...form.faculty.contact_details,
                        personal_email: e.target.value,
                      },
                    })
                  }
                  placeholder="email@institution.edu"
                />
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-mobile">Mobile Number</Label>
                <Input
                  id="new-mobile"
                  type="tel"
                  value={form.faculty.contact_details?.mobile_phone ?? ""}
                  onChange={(e) =>
                    setFaculty({
                      ...form.faculty,
                      contact_details: {
                        ...form.faculty.contact_details,
                        mobile_phone: e.target.value,
                      },
                    })
                  }
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Login Credentials */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Login Credentials
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-field-group">
                <Label htmlFor="new-username">Username *</Label>
                <Input
                  id="new-username"
                  value={form.username}
                  onChange={(e) => setField("username", e.target.value)}
                  placeholder="Login username"
                  autoComplete="new-password"
                  required
                />
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-role">Role *</Label>
                <Select
                  value={form.role}
                  onValueChange={(v) => setField("role", v)}
                >
                  <SelectTrigger id="new-role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((r) => (
                      <SelectItem key={r} value={r} className="capitalize">
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-password">Password *</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={form.password}
                  onChange={(e) => setField("password", e.target.value)}
                  placeholder="Min 6 characters"
                  autoComplete="new-password"
                  required
                />
              </div>

              <div className="form-field-group">
                <Label htmlFor="new-confirm">Confirm Password *</Label>
                <Input
                  id="new-confirm"
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => setField("confirmPassword", e.target.value)}
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
              disabled={createMutation.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Faculty"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
