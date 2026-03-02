import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Banknote,
  Edit2,
  FileText,
  GraduationCap,
  Heart,
  Loader2,
  MapPin,
  Phone,
  Save,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AddressTab from "./AddressTab";
import BankDetailsTab from "./BankDetailsTab";
import ContactDetailsTab from "./ContactDetailsTab";
import PersonalDetailsTab from "./PersonalDetailsTab";
import PersonalInfoTab from "./PersonalInfoTab";
import QualificationsTab from "./QualificationsTab";
import SpouseDetailsTab from "./SpouseDetailsTab";

const TABS = [
  {
    value: "personal-info",
    label: "Personal Info",
    shortLabel: "Info",
    icon: User,
  },
  {
    value: "personal-details",
    label: "Personal Details",
    shortLabel: "Details",
    icon: FileText,
  },
  {
    value: "spouse",
    label: "Spouse Details",
    shortLabel: "Spouse",
    icon: Heart,
  },
  { value: "address", label: "Address", shortLabel: "Address", icon: MapPin },
  { value: "contact", label: "Contact", shortLabel: "Contact", icon: Phone },
  {
    value: "qualifications",
    label: "Qualifications",
    shortLabel: "Quals",
    icon: GraduationCap,
  },
  { value: "bank", label: "Bank Details", shortLabel: "Bank", icon: Banknote },
];

export default function FacultyProfileForm({
  initialData,
  onSave,
  isSaving,
  canEdit = true,
  startInEditMode = false,
}) {
  const [formData, setFormData] = useState(initialData);
  const [isEditing, setIsEditing] = useState(startInEditMode);
  const [activeTab, setActiveTab] = useState("personal-info");

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleCancel = () => {
    setFormData(initialData);
    setIsEditing(false);
  };

  const handleSave = async () => {
    // Basic validation
    if (!formData.id?.trim()) {
      toast.error("Faculty ID is required");
      setActiveTab("personal-info");
      return;
    }
    if (!formData.first_name?.trim() || !formData.last_name?.trim()) {
      toast.error("First and last name are required");
      setActiveTab("personal-info");
      return;
    }
    if (!formData.department?.trim()) {
      toast.error("Department is required");
      setActiveTab("personal-info");
      return;
    }

    try {
      await onSave(formData);
      setIsEditing(false);
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  const isReadOnly = !isEditing;

  return (
    <div className="space-y-4">
      {/* Profile header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold shrink-0"
            style={{ background: "oklch(0.28 0.09 258)", color: "white" }}
          >
            {(formData.first_name?.[0] ?? "?").toUpperCase()}
            {(formData.last_name?.[0] ?? "").toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-display font-bold">
              {formData.first_name || "New Faculty"} {formData.last_name || ""}
            </h2>
            <div className="flex items-center gap-2 mt-1">
              {formData.id && (
                <Badge variant="outline" className="text-xs font-mono">
                  {formData.id}
                </Badge>
              )}
              {formData.department && (
                <span className="text-sm text-muted-foreground">
                  {formData.department}
                </span>
              )}
            </div>
          </div>
        </div>

        {canEdit && (
          <div className="flex items-center gap-2 shrink-0">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancel}
                  disabled={isSaving}
                  className="gap-2"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="gap-2"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="gap-2"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Tabbed form */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="overflow-x-auto pb-1">
          <TabsList className="h-auto p-1 gap-1 flex-nowrap min-w-max">
            {TABS.map(({ value, label, shortLabel, icon: Icon }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="gap-1.5 text-xs sm:text-sm px-2.5 sm:px-3 py-1.5"
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{shortLabel}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <div className="tab-form-section mt-2">
          <TabsContent value="personal-info" className="mt-0">
            <PersonalInfoTab
              data={formData}
              onChange={setFormData}
              isReadOnly={isReadOnly}
            />
          </TabsContent>

          <TabsContent value="personal-details" className="mt-0">
            <PersonalDetailsTab
              data={formData}
              onChange={setFormData}
              isReadOnly={isReadOnly}
            />
          </TabsContent>

          <TabsContent value="spouse" className="mt-0">
            <SpouseDetailsTab
              data={formData}
              onChange={setFormData}
              isReadOnly={isReadOnly}
            />
          </TabsContent>

          <TabsContent value="address" className="mt-0">
            <AddressTab
              data={formData}
              onChange={setFormData}
              isReadOnly={isReadOnly}
            />
          </TabsContent>

          <TabsContent value="contact" className="mt-0">
            <ContactDetailsTab
              data={formData}
              onChange={setFormData}
              isReadOnly={isReadOnly}
            />
          </TabsContent>

          <TabsContent value="qualifications" className="mt-0">
            <QualificationsTab
              data={formData}
              onChange={setFormData}
              isReadOnly={isReadOnly}
            />
          </TabsContent>

          <TabsContent value="bank" className="mt-0">
            <BankDetailsTab
              data={formData}
              onChange={setFormData}
              isReadOnly={isReadOnly}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
