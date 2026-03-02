import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function BankDetailsTab({ data, onChange, isReadOnly }) {
  const set = (field, value) =>
    onChange({
      ...data,
      bank_details: { ...data.bank_details, [field]: value },
    });

  const bd = data.bank_details || {};

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
          Bank Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-field-group sm:col-span-2">
            <Label htmlFor="account-holder">Account Holder Name</Label>
            <Input
              id="account-holder"
              value={bd.account_holder || ""}
              onChange={(e) => set("account_holder", e.target.value)}
              placeholder="Name as on bank account"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="account-number">Account Number</Label>
            <Input
              id="account-number"
              value={bd.account_number || ""}
              onChange={(e) => set("account_number", e.target.value)}
              placeholder="Bank account number"
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
            />
          </div>

          <div className="form-field-group">
            <Label htmlFor="ifsc-code">IFSC Code</Label>
            <Input
              id="ifsc-code"
              value={bd.ifsc_code || ""}
              onChange={(e) => set("ifsc_code", e.target.value.toUpperCase())}
              placeholder="e.g. SBIN0000123"
              maxLength={11}
              readOnly={isReadOnly}
              disabled={isReadOnly}
              className={
                isReadOnly
                  ? "bg-muted text-muted-foreground font-mono"
                  : "font-mono"
              }
            />
          </div>

          <div className="form-field-group sm:col-span-2">
            <Label htmlFor="bank-name">Bank Name</Label>
            <Input
              id="bank-name"
              value={bd.bank_name || ""}
              onChange={(e) => set("bank_name", e.target.value)}
              placeholder="e.g. State Bank of India"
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
