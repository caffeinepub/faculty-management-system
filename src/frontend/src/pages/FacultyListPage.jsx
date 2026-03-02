import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Edit2,
  Eye,
  Loader2,
  Plus,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import CreateFacultyDialog from "../components/faculty/CreateFacultyDialog";
import { useAllFaculties, useDeleteFaculty } from "../hooks/useFaculty";

const PAGE_SIZE = 10;

export default function FacultyListPage() {
  const navigate = useNavigate();
  const { data: faculties = [], isLoading, error } = useAllFaculties();
  const deleteMutation = useDeleteFaculty();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);

  const filtered = faculties.filter((f) => {
    const q = search.toLowerCase();
    return (
      f.id?.toLowerCase().includes(q) ||
      f.first_name?.toLowerCase().includes(q) ||
      f.last_name?.toLowerCase().includes(q) ||
      f.department?.toLowerCase().includes(q) ||
      f.contact_details?.personal_email?.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      toast.success(
        `Faculty "${deleteTarget.first_name} ${deleteTarget.last_name}" deleted`,
      );
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error("Failed to delete faculty. Please try again.");
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold">Faculty List</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage all faculty members in the system
          </p>
        </div>
        <Button
          onClick={() => setCreateOpen(true)}
          className="gap-2 self-start"
        >
          <Plus className="w-4 h-4" />
          Add Faculty
        </Button>
      </motion.div>

      {/* Search & stats bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between"
      >
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search faculty..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9 h-9"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>
            {isLoading
              ? "Loading..."
              : `${filtered.length} of ${faculties.length} faculty`}
          </span>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="border border-border rounded-lg overflow-hidden bg-card shadow-card"
      >
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead className="font-semibold text-foreground">
                Faculty ID
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Name
              </TableHead>
              <TableHead className="font-semibold text-foreground hidden md:table-cell">
                Department
              </TableHead>
              <TableHead className="font-semibold text-foreground hidden lg:table-cell">
                Email
              </TableHead>
              <TableHead className="font-semibold text-foreground hidden sm:table-cell">
                Qualifications
              </TableHead>
              <TableHead className="font-semibold text-foreground text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              ["r1", "r2", "r3", "r4", "r5", "r6"].map((rk) => (
                <TableRow key={rk}>
                  {["c1", "c2", "c3", "c4", "c5", "c6"].map((ck) => (
                    <TableCell key={ck}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : error ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-12 text-muted-foreground"
                >
                  <div className="space-y-2">
                    <p className="font-medium text-destructive">
                      Failed to load faculty
                    </p>
                    <p className="text-sm">{error.message}</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : paginated.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12">
                  <div className="space-y-2 text-muted-foreground">
                    <Users className="w-10 h-10 mx-auto opacity-30" />
                    <p className="font-medium">
                      {search
                        ? "No faculty matching your search"
                        : "No faculty records yet"}
                    </p>
                    {!search && (
                      <p className="text-sm">
                        Click "Add Faculty" to create the first record
                      </p>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((faculty) => (
                <TableRow
                  key={faculty.id}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <TableCell>
                    <Badge variant="outline" className="font-mono text-xs">
                      {faculty.id}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0"
                        style={{
                          background: "oklch(0.93 0.015 255)",
                          color: "oklch(0.28 0.09 258)",
                        }}
                      >
                        {(faculty.first_name?.[0] ?? "?").toUpperCase()}
                      </div>
                      <span className="font-medium text-sm">
                        {faculty.first_name} {faculty.last_name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {faculty.department || "—"}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {faculty.contact_details?.personal_email || "—"}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {faculty.qualifications?.slice(0, 2).map((q) => (
                        <Badge
                          key={`${q.qualification_name}-${q.year_completed}`}
                          variant="secondary"
                          className="text-xs py-0"
                        >
                          {q.qualification_name}
                        </Badge>
                      ))}
                      {(faculty.qualifications?.length ?? 0) > 2 && (
                        <Badge variant="outline" className="text-xs py-0">
                          +{faculty.qualifications.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          navigate({ to: `/faculty/${faculty.id}` })
                        }
                        title="View profile"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          navigate({
                            to: `/faculty/${faculty.id}`,
                            search: { edit: true },
                          })
                        }
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => setDeleteTarget(faculty)}
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Faculty Record?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>
                {deleteTarget?.first_name} {deleteTarget?.last_name}
              </strong>{" "}
              (ID: {deleteTarget?.id})? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Create dialog */}
      <CreateFacultyDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
