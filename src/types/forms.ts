export type FormFieldType =
  | "short_text"
  | "long_text"
  | "email"
  | "phone"
  | "number"
  | "date"
  | "dropdown"
  | "radio"
  | "checkbox"
  | "multi_select"
  | "file_upload"
  | "consent_checkbox"
  | "section_heading"
  | "description";

export interface DynamicFormField {
  id: string;
  key: string;
  type: FormFieldType;
  label: string;
  placeholder?: string;
  helpText?: string;
  defaultValue?: string;
  required: boolean;
  enabled: boolean;
  options?: string[];
  step?: number;
  conditionFieldKey?: string;
  conditionEquals?: string;
}

export interface DynamicFormRecord {
  id: string;
  slug: string;
  title: string;
  description: string;
  status: "draft" | "published" | "archived";
  opens_at: string | null;
  closes_at: string | null;
  max_registrations: number | null;
  max_attendees: number | null;
  dedupe_rule: "none" | "phone" | "email" | "phone_or_email";
  auto_confirm: boolean;
  enable_waitlist: boolean;
  issue_qr_ticket: boolean;
  is_multi_step: boolean;
  success_message: string;
  full_message: string;
  privacy_policy_text: string;
  active_version_id: string | null;
}
