import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ContactDetailsTab({ data, onChange, isReadOnly }) {
  const set = (field, value) =>
    onChange({
      ...data,
      contact_details: { ...data.contact_details, [field]: value },
    });

  const cd = data.contact_details || {};

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
          Contact Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-field-group">
            <Label htmlFor="mobile-phone">Mobile Phone (Primary)</Label>
            <Input
              id="mobile-phone"
              type="tel"
              value={cd.mobile_phone || ""}
              onChange={(e) => set("mobile_phone", e.target.value)}
              placeholder="+91 XXXXX XXXXX"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="alternate-no">Alternate Phone</Label>
            <Input
              id="alternate-no"
              type="tel"
              value={cd.alternate_no || ""}
              onChange={(e) => set("alternate_no", e.target.value)}
              placeholder="+91 XXXXX XXXXX"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group sm:col-span-2">
            <Label htmlFor="personal-email">Personal Email</Label>
            <Input
              id="personal-email"
              type="email"
              value={cd.personal_email || ""}
              onChange={(e) => set("personal_email", e.target.value)}
              placeholder="email@example.com"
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
