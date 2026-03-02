import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { INDIAN_STATES } from "../../constants/dropdowns";

function AddressFields({ prefix, address, onChange, isReadOnly }) {
  const set = (field, value) => onChange({ ...address, [field]: value });

  const StateInput = () =>
    isReadOnly ? (
      <Input
        value={address?.state || ""}
        readOnly
        disabled
        className="bg-muted text-muted-foreground"
      />
    ) : (
      <Select
        value={address?.state || ""}
        onValueChange={(v) => set("state", v)}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select state" />
        </SelectTrigger>
        <SelectContent>
          {INDIAN_STATES.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="form-field-group sm:col-span-2">
        <Label htmlFor={`${prefix}-line1`}>Address Line 1</Label>
        <Input
          id={`${prefix}-line1`}
          value={address?.address_line_1 || ""}
          onChange={(e) => set("address_line_1", e.target.value)}
          placeholder="Street address, building no."
          readOnly={isReadOnly}
          disabled={isReadOnly}
          className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
        />
      </div>

      <div className="form-field-group">
        <Label htmlFor={`${prefix}-city`}>City / Town</Label>
        <Input
          id={`${prefix}-city`}
          value={address?.city || ""}
          onChange={(e) => set("city", e.target.value)}
          placeholder="City"
          readOnly={isReadOnly}
          disabled={isReadOnly}
          className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
        />
      </div>

      <div className="form-field-group">
        <Label htmlFor={`${prefix}-postal`}>Postal Code</Label>
        <Input
          id={`${prefix}-postal`}
          value={address?.postal_code || ""}
          onChange={(e) => set("postal_code", e.target.value)}
          placeholder="PIN code"
          readOnly={isReadOnly}
          disabled={isReadOnly}
          className={isReadOnly ? "bg-muted text-muted-foreground" : ""}
        />
      </div>

      <div className="form-field-group sm:col-span-2">
        <Label htmlFor={`${prefix}-state`}>State</Label>
        <StateInput />
      </div>
    </div>
  );
}

export default function AddressTab({ data, onChange, isReadOnly }) {
  const [sameAsComm, setSameAsComm] = useState(false);

  const setComm = (addr) => onChange({ ...data, communication_address: addr });
  const setPerma = (addr) => onChange({ ...data, permanent_address: addr });

  const handleSameAsComm = (checked) => {
    setSameAsComm(checked);
    if (checked) {
      onChange({
        ...data,
        permanent_address: { ...data.communication_address },
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Communication Address */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
          Communication Address
        </h3>
        <AddressFields
          prefix="comm"
          address={data.communication_address}
          onChange={setComm}
          isReadOnly={isReadOnly}
        />
      </div>

      {/* Permanent Address */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            Permanent Address
          </h3>
          {!isReadOnly && (
            <div className="flex items-center gap-2">
              <Checkbox
                id="same-as-comm"
                checked={sameAsComm}
                onCheckedChange={handleSameAsComm}
              />
              <Label htmlFor="same-as-comm" className="text-sm cursor-pointer">
                Same as Communication Address
              </Label>
            </div>
          )}
        </div>
        <AddressFields
          prefix="perm"
          address={data.permanent_address}
          onChange={sameAsComm ? () => {} : setPerma}
          isReadOnly={isReadOnly || sameAsComm}
        />
      </div>
    </div>
  );
}
