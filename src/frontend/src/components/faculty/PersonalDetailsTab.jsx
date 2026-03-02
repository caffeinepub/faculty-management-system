import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BLOOD_GROUPS,
  GENDERS,
  MARITAL_STATUSES,
} from "../../constants/dropdowns";

export default function PersonalDetailsTab({ data, onChange, isReadOnly }) {
  const set = (field, value) =>
    onChange({
      ...data,
      personal_details: { ...data.personal_details, [field]: value },
    });

  const pd = data.personal_details || {};

  const ReadSelect = ({ value, placeholder }) => (
    <Input
      value={value || ""}
      placeholder={placeholder}
      readOnly
      disabled
      className="bg-muted text-muted-foreground"
    />
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
          Personal Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-field-group">
            <Label>Gender</Label>
            {isReadOnly ? (
              <ReadSelect value={pd.gender} placeholder="Gender" />
            ) : (
              <Select
                value={pd.gender || ""}
                onValueChange={(v) => set("gender", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  {GENDERS.map((g) => (
                    <SelectItem key={g} value={g}>
                      {g}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          <div className="form-field-group">
            <Label htmlFor="date-of-birth">Date of Birth</Label>
            <Input
              id="date-of-birth"
              type="date"
              value={pd.date_of_birth || ""}
              onChange={(e) => set("date_of_birth", e.target.value)}
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group">
            <Label>Blood Group</Label>
            {isReadOnly ? (
              <ReadSelect value={pd.blood_group} placeholder="Blood Group" />
            ) : (
              <Select
                value={pd.blood_group || ""}
                onValueChange={(v) => set("blood_group", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select blood group" />
                </SelectTrigger>
                <SelectContent>
                  {BLOOD_GROUPS.map((bg) => (
                    <SelectItem key={bg} value={bg}>
                      {bg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          <div className="form-field-group">
            <Label>Marital Status</Label>
            {isReadOnly ? (
              <ReadSelect
                value={pd.marital_status}
                placeholder="Marital Status"
              />
            ) : (
              <Select
                value={pd.marital_status || ""}
                onValueChange={(v) => set("marital_status", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select marital status" />
                </SelectTrigger>
                <SelectContent>
                  {MARITAL_STATUSES.map((ms) => (
                    <SelectItem key={ms} value={ms}>
                      {ms}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
