import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEPARTMENTS } from "../../constants/dropdowns";

export default function PersonalInfoTab({ data, onChange, isReadOnly }) {
  const set = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
          Basic Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-field-group">
            <Label htmlFor="faculty-id">Faculty ID</Label>
            <Input
              id="faculty-id"
              value={data.id || ""}
              onChange={(e) => set("id", e.target.value)}
              placeholder="e.g., FAC001"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="department">Department</Label>
            {isReadOnly ? (
              <Input
                value={data.department || ""}
                readOnly
                disabled
                className="bg-muted text-muted-foreground"
              />
            ) : (
              <Select
                value={data.department || ""}
                onValueChange={(v) => set("department", v)}
              >
                <SelectTrigger id="department">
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
            )}
          </div>

          <div className="form-field-group">
            <Label htmlFor="first-name">First Name (Father's Name)</Label>
            <Input
              id="first-name"
              value={data.first_name || ""}
              onChange={(e) => set("first_name", e.target.value)}
              placeholder="First name"
              readOnly={isReadOnly}
              disabled={isReadOnly}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="last-name">Last Name (Mother's Name)</Label>
            <Input
              id="last-name"
              value={data.last_name || ""}
              onChange={(e) => set("last_name", e.target.value)}
              placeholder="Last name"
              readOnly={isReadOnly}
              disabled={isReadOnly}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="dob">Date of Birth</Label>
            <Input
              id="dob"
              type="date"
              value={data.dob || ""}
              onChange={(e) => set("dob", e.target.value)}
              readOnly={isReadOnly}
              disabled={isReadOnly}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
