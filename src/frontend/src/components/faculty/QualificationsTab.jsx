import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { QUALIFICATIONS } from "../../constants/dropdowns";
import { emptyQualification } from "../../utils/facultyDefaults";

export default function QualificationsTab({ data, onChange, isReadOnly }) {
  const quals = data.qualifications || [];

  const setQuals = (newQuals) =>
    onChange({ ...data, qualifications: newQuals });

  const addQualification = () => {
    setQuals([...quals, emptyQualification()]);
  };

  const removeQualification = (idx) => {
    setQuals(quals.filter((_, i) => i !== idx));
  };

  const updateQualification = (idx, field, value) => {
    setQuals(
      quals.map((q, i) =>
        i === idx
          ? {
              ...q,
              [field]:
                field === "year_completed"
                  ? BigInt(value || new Date().getFullYear())
                  : value,
            }
          : q,
      ),
    );
  };

  if (isReadOnly && quals.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground">
        <GraduationCap className="w-10 h-10 mx-auto opacity-30 mb-3" />
        <p>No qualifications recorded</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Qualification Details
        </h3>
        {!isReadOnly && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addQualification}
            className="gap-2"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Qualification
          </Button>
        )}
      </div>

      {quals.length === 0 && !isReadOnly ? (
        <div className="text-center py-8 border border-dashed border-border rounded-lg text-muted-foreground">
          <GraduationCap className="w-8 h-8 mx-auto opacity-30 mb-2" />
          <p className="text-sm">No qualifications added yet</p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={addQualification}
            className="mt-2 gap-2"
          >
            <Plus className="w-4 h-4" />
            Add First Qualification
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {quals.map((qual, idx) => (
            <div
              key={`qual-${idx}-${qual.qualification_name}`}
              className="p-4 border border-border rounded-lg bg-muted/20 relative"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Qualification #{idx + 1}
                </div>
                {!isReadOnly && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10 -mt-1 -mr-1"
                    onClick={() => removeQualification(idx)}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-field-group">
                  <Label>Course / Qualification</Label>
                  {isReadOnly ? (
                    <Input
                      value={qual.qualification_name || ""}
                      readOnly
                      disabled
                      className="bg-muted text-muted-foreground"
                    />
                  ) : (
                    <Select
                      value={qual.qualification_name || ""}
                      onValueChange={(v) =>
                        updateQualification(idx, "qualification_name", v)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select qualification" />
                      </SelectTrigger>
                      <SelectContent>
                        {QUALIFICATIONS.map((q) => (
                          <SelectItem key={q} value={q}>
                            {q}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                <div className="form-field-group">
                  <Label>Year of Completion</Label>
                  <Input
                    type="number"
                    min={1900}
                    max={new Date().getFullYear()}
                    value={qual.year_completed?.toString() || ""}
                    onChange={(e) =>
                      updateQualification(idx, "year_completed", e.target.value)
                    }
                    placeholder="e.g. 2020"
                    readOnly={isReadOnly}
                    disabled={isReadOnly}
                    className={
                      isReadOnly ? "bg-muted text-muted-foreground" : ""
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
