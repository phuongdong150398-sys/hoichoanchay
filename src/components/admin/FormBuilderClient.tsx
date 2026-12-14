"use client";

import { useState } from "react";
import {
  Plus,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Monitor,
  Smartphone,
  Save,
  GripVertical,
} from "lucide-react";
import type {
  DynamicFormField,
  DynamicFormRecord,
  FormFieldType,
} from "@/types/forms";
import { saveFormBuilderAction } from "@/features/admin/form-actions";
import { useAdminToast } from "@/components/admin/AdminToast";

const FIELD_TYPES: Array<{ type: FormFieldType; label: string }> = [
  { type: "short_text", label: "Văn bản ngắn" },
  { type: "long_text", label: "Văn bản dài" },
  { type: "email", label: "Email" },
  { type: "phone", label: "Số điện thoại" },
  { type: "number", label: "Số lượng / Số" },
  { type: "date", label: "Ngày tháng" },
  { type: "dropdown", label: "Dropdown" },
  { type: "radio", label: "Radio (Chọn 1)" },
  { type: "checkbox", label: "Checkbox" },
  { type: "multi_select", label: "Chọn nhiều" },
  { type: "file_upload", label: "Tải tệp lên" },
  { type: "consent_checkbox", label: "Đồng ý điều khoản" },
  { type: "section_heading", label: "Tiêu đề phân khu" },
  { type: "description", label: "Đoạn mô tả" },
];

export function FormBuilderClient({
  form,
  initialFields,
  versions,
}: {
  form: DynamicFormRecord;
  initialFields: DynamicFormField[];
  versions: Array<{ id: string; version_number: number; created_at: string }>;
}) {
  const { showToast } = useAdminToast();
  const [title, setTitle] = useState(form.title);
  const [description, setDescription] = useState(form.description);
  const [status, setStatus] = useState(form.status);
  const [maxRegistrations, setMaxRegistrations] = useState<string>(
    form.max_registrations ? String(form.max_registrations) : ""
  );
  const [autoConfirm, setAutoConfirm] = useState(form.auto_confirm);
  const [enableWaitlist, setEnableWaitlist] = useState(form.enable_waitlist);
  const [issueQrTicket, setIssueQrTicket] = useState(form.issue_qr_ticket);
  const [isMultiStep, setIsMultiStep] = useState(form.is_multi_step);
  const [dedupeRule, setDedupeRule] = useState(form.dedupe_rule);
  const [successMessage, setSuccessMessage] = useState(form.success_message);
  const [fullMessage, setFullMessage] = useState(form.full_message);

  const [fields, setFields] = useState<DynamicFormField[]>(initialFields);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialFields[0]?.id ?? null
  );
  const [previewMode, setPreviewMode] = useState<"edit" | "desktop" | "mobile">(
    "edit"
  );
  const [saving, setSaving] = useState(false);

  const selectedField = fields.find((f) => f.id === selectedId) ?? null;

  const addField = (type: FormFieldType) => {
    const id = `f-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const label =
      FIELD_TYPES.find((t) => t.type === type)?.label ?? "Trường mới";
    const newField: DynamicFormField = {
      id,
      key: `field_${fields.length + 1}`,
      type,
      label,
      placeholder: "",
      required: false,
      enabled: true,
      step: 1,
      options:
        type === "dropdown" || type === "radio" || type === "multi_select"
          ? ["Lựa chọn 1", "Lựa chọn 2"]
          : undefined,
    };
    setFields((prev) => [...prev, newField]);
    setSelectedId(id);
  };

  const updateField = (id: string, patch: Partial<DynamicFormField>) => {
    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...patch } : f))
    );
  };

  const moveField = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= fields.length) return;
    setFields((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      if (item) next.splice(target, 0, item);
      return next;
    });
  };

  const duplicateField = (field: DynamicFormField) => {
    const copy: DynamicFormField = {
      ...field,
      id: `f-${Date.now()}`,
      key: `${field.key}_copy`,
      label: `${field.label} (Bản sao)`,
    };
    setFields((prev) => [...prev, copy]);
    setSelectedId(copy.id);
  };

  const removeField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const handleSave = async () => {
    setSaving(true);
    const res = await saveFormBuilderAction({
      formId: form.id,
      title,
      description,
      status,
      maxRegistrations: maxRegistrations ? Number(maxRegistrations) : null,
      autoConfirm,
      enableWaitlist,
      issueQrTicket,
      isMultiStep,
      dedupeRule,
      successMessage,
      fullMessage,
      fields,
    });
    setSaving(false);
    if (res.ok) {
      showToast(
        `Đã lưu phiên bản v${res.versionNumber} (${status === "published" ? "Đã xuất bản" : "Bản nháp"}).`,
        "success"
      );
    } else {
      showToast(res.error ?? "Lỗi lưu biểu mẫu.", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-forest/15 bg-white p-4 text-ink">
        <div>
          <p className="font-mono text-xs text-forest">
            URL công khai: /register/{form.slug}
          </p>
          <h1 className="font-serif text-2xl font-semibold">{title}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewMode("edit")}
            className={`cursor-pointer border px-3 py-1.5 text-xs font-semibold ${
              previewMode === "edit"
                ? "border-forest bg-forest text-white"
                : "border-forest/20"
            }`}
          >
            Thiết kế
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("desktop")}
            className={`inline-flex cursor-pointer items-center gap-1 border px-3 py-1.5 text-xs font-semibold ${
              previewMode === "desktop"
                ? "border-forest bg-forest text-white"
                : "border-forest/20"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("mobile")}
            className={`inline-flex cursor-pointer items-center gap-1 border px-3 py-1.5 text-xs font-semibold ${
              previewMode === "mobile"
                ? "border-forest bg-forest text-white"
                : "border-forest/20"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            Mobile
          </button>
          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as DynamicFormRecord["status"])
            }
            className="border border-forest/20 px-3 py-1.5 text-xs font-semibold"
          >
            <option value="draft">Bản nháp (Draft)</option>
            <option value="published">Xuất bản (Published)</option>
            <option value="archived">Lưu trữ</option>
          </select>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-forest px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Đang lưu..." : "Lưu phiên bản"}
          </button>
        </div>
      </div>

      {previewMode !== "edit" ? (
        <div className="flex justify-center border border-forest/15 bg-beige/40 p-6">
          <div
            className={`border border-forest/20 bg-white p-6 text-ink ${
              previewMode === "mobile" ? "w-full max-w-[375px]" : "w-full max-w-2xl"
            }`}
          >
            <h2 className="font-serif text-2xl font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted">{description}</p>
            <div className="mt-6 space-y-4">
              {fields
                .filter((f) => f.enabled)
                .map((f) => (
                  <div key={f.id}>
                    {f.type === "section_heading" ? (
                      <h3 className="border-b border-forest/15 pb-1 font-serif text-lg font-semibold">
                        {f.label}
                      </h3>
                    ) : f.type === "description" ? (
                      <p className="text-xs text-muted">{f.label}</p>
                    ) : (
                      <div>
                        <label className="block text-xs font-semibold uppercase">
                          {f.label} {f.required && "*"}
                        </label>
                        <input
                          disabled
                          placeholder={f.placeholder || f.label}
                          className="mt-1 w-full border border-forest/20 bg-ivory/40 px-3 py-2 text-sm"
                        />
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Field Palette */}
          <div className="space-y-4 border border-forest/15 bg-white p-4 text-ink lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">
              Thêm trường dữ liệu
            </h2>
            <div className="grid grid-cols-1 gap-1.5">
              {FIELD_TYPES.map((ft) => (
                <button
                  key={ft.type}
                  type="button"
                  onClick={() => addField(ft.type)}
                  className="flex cursor-pointer items-center justify-between border border-forest/15 px-3 py-2 text-left text-xs hover:bg-ivory"
                >
                  <span>{ft.label}</span>
                  <Plus className="h-3.5 w-3.5 text-forest" />
                </button>
              ))}
            </div>

            <div className="border-t border-forest/10 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                Lịch sử phiên bản ({versions.length})
              </h3>
              <ul className="mt-2 space-y-1 text-xs text-muted">
                {versions.slice(0, 5).map((v) => (
                  <li key={v.id}>
                    v{v.version_number} •{" "}
                    {new Date(v.created_at).toLocaleDateString("vi-VN")}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center: Form Canvas */}
          <div className="space-y-3 border border-forest/15 bg-white p-5 text-ink lg:col-span-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">
              Cấu trúc biểu mẫu ({fields.length} trường)
            </h2>
            {fields.map((field, idx) => (
              <div
                key={field.id}
                onClick={() => setSelectedId(field.id)}
                className={`cursor-pointer border p-3 transition-colors ${
                  selectedId === field.id
                    ? "border-forest bg-ivory/70"
                    : "border-forest/15 hover:border-forest/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <GripVertical className="h-4 w-4 text-muted" />
                    <div>
                      <p className="text-sm font-semibold">
                        {field.label}{" "}
                        {field.required && (
                          <span className="text-red-700">*</span>
                        )}
                      </p>
                      <p className="font-mono text-[11px] text-muted">
                        {field.type} • key: {field.key}
                        {!field.enabled && " (Đang tắt)"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        moveField(idx, -1);
                      }}
                      aria-label="Lên"
                      className="p-1 hover:bg-beige"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        moveField(idx, 1);
                      }}
                      aria-label="Xuống"
                      className="p-1 hover:bg-beige"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        duplicateField(field);
                      }}
                      aria-label="Nhân bản"
                      className="p-1 hover:bg-beige"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeField(field.id);
                      }}
                      aria-label="Xóa"
                      className="p-1 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Field & Form Settings */}
          <div className="space-y-6 border border-forest/15 bg-white p-5 text-ink lg:col-span-4">
            {selectedField ? (
              <div className="space-y-3 text-xs">
                <h2 className="font-semibold uppercase tracking-wider text-forest">
                  Thuộc tính trường đang chọn
                </h2>
                <div>
                  <label className="font-semibold">Nhãn (Label)</label>
                  <input
                    value={selectedField.label}
                    onChange={(e) =>
                      updateField(selectedField.id, { label: e.target.value })
                    }
                    className="mt-1 w-full border border-forest/20 px-3 py-1.5"
                  />
                </div>
                <div>
                  <label className="font-semibold">Mã trường (Key)</label>
                  <input
                    value={selectedField.key}
                    onChange={(e) =>
                      updateField(selectedField.id, { key: e.target.value })
                    }
                    className="mt-1 w-full border border-forest/20 px-3 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold">Placeholder</label>
                  <input
                    value={selectedField.placeholder ?? ""}
                    onChange={(e) =>
                      updateField(selectedField.id, {
                        placeholder: e.target.value,
                      })
                    }
                    className="mt-1 w-full border border-forest/20 px-3 py-1.5"
                  />
                </div>
                {(selectedField.type === "dropdown" ||
                  selectedField.type === "radio" ||
                  selectedField.type === "multi_select") && (
                  <div>
                    <label className="font-semibold">
                      Danh sách lựa chọn (mỗi dòng 1 mục)
                    </label>
                    <textarea
                      rows={3}
                      value={(selectedField.options ?? []).join("\n")}
                      onChange={(e) =>
                        updateField(selectedField.id, {
                          options: e.target.value.split("\n"),
                        })
                      }
                      className="mt-1 w-full border border-forest/20 px-3 py-1.5"
                    />
                  </div>
                )}
                <div className="flex gap-4 pt-1">
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={selectedField.required}
                      onChange={(e) =>
                        updateField(selectedField.id, {
                          required: e.target.checked,
                        })
                      }
                    />
                    <span>Bắt buộc</span>
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={selectedField.enabled}
                      onChange={(e) =>
                        updateField(selectedField.id, {
                          enabled: e.target.checked,
                        })
                      }
                    />
                    <span>Hiển thị</span>
                  </label>
                </div>
                <div className="border-t border-forest/10 pt-2">
                  <label className="font-semibold">
                    Hiển thị có điều kiện (Conditional Logic)
                  </label>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    <input
                      placeholder="Key trường nguồn"
                      value={selectedField.conditionFieldKey ?? ""}
                      onChange={(e) =>
                        updateField(selectedField.id, {
                          conditionFieldKey: e.target.value,
                        })
                      }
                      className="border border-forest/20 px-2 py-1"
                    />
                    <input
                      placeholder="Bằng giá trị"
                      value={selectedField.conditionEquals ?? ""}
                      onChange={(e) =>
                        updateField(selectedField.id, {
                          conditionEquals: e.target.value,
                        })
                      }
                      className="border border-forest/20 px-2 py-1"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted">
                Chọn một trường bên cạnh để chỉnh sửa.
              </p>
            )}

            <div className="space-y-3 border-t border-forest/15 pt-4 text-xs">
              <h2 className="font-semibold uppercase tracking-wider text-forest">
                Cấu hình Form
              </h2>
              <div>
                <label className="font-semibold">Tiêu đề biểu mẫu</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full border border-forest/20 px-3 py-1.5"
                />
              </div>
              <div>
                <label className="font-semibold">Giới hạn số lượt đăng ký</label>
                <input
                  type="number"
                  value={maxRegistrations}
                  onChange={(e) => setMaxRegistrations(e.target.value)}
                  placeholder="Không giới hạn"
                  className="mt-1 w-full border border-forest/20 px-3 py-1.5"
                />
              </div>
              <div>
                <label className="font-semibold">Chống trùng lặp</label>
                <select
                  value={dedupeRule}
                  onChange={(e) =>
                    setDedupeRule(
                      e.target.value as DynamicFormRecord["dedupe_rule"]
                    )
                  }
                  className="mt-1 w-full border border-forest/20 px-3 py-1.5"
                >
                  <option value="phone_or_email">SĐT hoặc Email</option>
                  <option value="phone">Theo Số điện thoại</option>
                  <option value="email">Theo Email</option>
                  <option value="none">Không kiểm tra trùng</option>
                </select>
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={autoConfirm}
                  onChange={(e) => setAutoConfirm(e.target.checked)}
                />
                <span>Tự động xác nhận (không cần duyệt tay)</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={issueQrTicket}
                  onChange={(e) => setIssueQrTicket(e.target.checked)}
                />
                <span>Tự động phát hành vé QR khi xác nhận</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={enableWaitlist}
                  onChange={(e) => setEnableWaitlist(e.target.checked)}
                />
                <span>Bật danh sách chờ khi hết chỗ</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isMultiStep}
                  onChange={(e) => setIsMultiStep(e.target.checked)}
                />
                <span>Chế độ nhiều bước (Multi-step)</span>
              </label>
              <div>
                <label className="font-semibold">Thông báo thành công</label>
                <textarea
                  rows={2}
                  value={successMessage}
                  onChange={(e) => setSuccessMessage(e.target.value)}
                  className="mt-1 w-full border border-forest/20 px-3 py-1.5"
                />
              </div>
              <div>
                <label className="font-semibold">Thông báo khi hết chỗ</label>
                <textarea
                  rows={2}
                  value={fullMessage}
                  onChange={(e) => setFullMessage(e.target.value)}
                  className="mt-1 w-full border border-forest/20 px-3 py-1.5"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
