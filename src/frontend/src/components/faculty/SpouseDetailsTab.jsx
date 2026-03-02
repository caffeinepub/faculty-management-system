import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SpouseDetailsTab({ data, onChange, isReadOnly }) {
  const set = (field, value) =>
    onChange({
      ...data,
      spouse_details: { ...data.spouse_details, [field]: value },
    });

  const sd = data.spouse_details || {};

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
          Spouse Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-field-group">
            <Label htmlFor="spouse-name">Spouse Name</Label>
            <Input
              id="spouse-name"
              value={sd.spouse_name || ""}
              onChange={(e) => set("spouse_name", e.target.value)}
              placeholder="Full name of spouse"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="spouse-occupation">Spouse Occupation</Label>
            <Input
              id="spouse-occupation"
              value={sd.spouse_occupation || ""}
              onChange={(e) => set("spouse_occupation", e.target.value)}
              placeholder="Occupation"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="spouse-qualification">Spouse Qualification</Label>
            <Input
              id="spouse-qualification"
              value={sd.spouse_qualification || ""}
              onChange={(e) => set("spouse_qualification", e.target.value)}
              placeholder="Highest qualification"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="spouse-income">Spouse Income (Annual)</Label>
            <Input
              id="spouse-income"
              value={sd.spouse_income || ""}
              onChange={(e) => set("spouse_income", e.target.value)}
              placeholder="Annual income"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
