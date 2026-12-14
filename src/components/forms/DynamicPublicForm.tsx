"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { DynamicFormField } from "@/types/forms";
import { QRDisplay } from "@/components/ticketing/QRDisplay";

export function DynamicPublicForm({
  slug,
  fields,
}: {
  slug: string;
  fields: DynamicFormField[];
}) {
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    registrationCode: string;
    message: string;
    ticket?: { ticketCode: string; qrToken: string } | null;
  } | null>(null);

  const visibleFields = fields.filter((f) => {
    if (!f.enabled) return false;
    if (f.conditionFieldKey && f.conditionEquals) {
      return String(values[f.conditionFieldKey] ?? "") === f.conditionEquals;
    }
    return true;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch(`/api/register/form/${slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as {
        registrationCode?: string;
        message?: string;
        ticket?: { ticketCode: string; qrToken: string } | null;
        error?: string;
      };
      if (!res.ok) {
        setError(json.error ?? "Không thể gửi đăng ký.");
        return;
      }
      setResult({
        registrationCode: json.registrationCode ?? "",
        message: json.message ?? "Đăng ký thành công.",
        ticket: json.ticket ?? null,
      });
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="border border-forest/20 bg-white p-8">
        <div className="flex items-start gap-3 text-forest">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              {result.message}
            </h2>
            <p className="mt-2 font-mono text-xs text-forest">
              Mã đăng ký: {result.registrationCode}
            </p>
          </div>
        </div>
        {result.ticket && (
          <div className="mt-6 border-t border-forest/10 pt-6">
            <p className="mb-3 text-sm font-semibold text-ink">
              Vé điện tử QR của bạn:
            </p>
            <QRDisplay
              qrToken={result.ticket.qrToken}
              ticketCode={result.ticket.ticketCode}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-forest/15 bg-white p-6 sm:p-10"
    >
      {error && (
        <div className="border border-red-300 bg-red-50 p-4 text-xs text-red-800">
          {error}
        </div>
      )}

      {visibleFields.map((field) => {
        if (field.type === "section_heading") {
          return (
            <h3
              key={field.id}
              className="border-b border-forest/15 pt-2 pb-1 font-serif text-xl font-semibold text-ink"
            >
              {field.label}
            </h3>
          );
        }
        if (field.type === "description") {
          return (
            <p key={field.id} className="text-sm text-muted">
              {field.label}
            </p>
          );
        }
        if (field.type === "consent_checkbox" || field.type === "checkbox") {
          return (
            <label key={field.id} className="flex items-start gap-3 text-sm text-muted">
              <input
                type="checkbox"
                required={field.required}
                checked={Boolean(values[field.key])}
                onChange={(e) =>
                  setValues((p) => ({ ...p, [field.key]: e.target.checked }))
                }
                className="mt-1 h-4 w-4 accent-forest"
              />
              <span>
                {field.label} {field.required && "*"}
              </span>
            </label>
          );
        }
        if (field.type === "dropdown") {
          return (
            <div key={field.id}>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                {field.label} {field.required && "*"}
              </label>
              <select
                required={field.required}
                value={String(values[field.key] ?? "")}
                onChange={(e) =>
                  setValues((p) => ({ ...p, [field.key]: e.target.value }))
                }
                className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm"
              >
                <option value="">-- Chọn --</option>
                {(field.options ?? []).map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          );
        }
        if (field.type === "long_text") {
          return (
            <div key={field.id}>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                {field.label} {field.required && "*"}
              </label>
              <textarea
                rows={3}
                required={field.required}
                placeholder={field.placeholder}
                value={String(values[field.key] ?? "")}
                onChange={(e) =>
                  setValues((p) => ({ ...p, [field.key]: e.target.value }))
                }
                className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm"
              />
            </div>
          );
        }

        const inputType =
          field.type === "email"
            ? "email"
            : field.type === "phone"
            ? "tel"
            : field.type === "number"
            ? "number"
            : field.type === "date"
            ? "date"
            : "text";

        return (
          <div key={field.id}>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
              {field.label} {field.required && "*"}
            </label>
            <input
              type={inputType}
              required={field.required}
              placeholder={field.placeholder}
              value={String(values[field.key] ?? "")}
              onChange={(e) =>
                setValues((p) => ({ ...p, [field.key]: e.target.value }))
              }
              className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm"
            />
          </div>
        );
      })}

      <button
        type="submit"
        disabled={submitting}
        className="w-full cursor-pointer bg-forest px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-forest-dark disabled:opacity-50 sm:w-auto"
      >
        {submitting ? "Đang gửi..." : "Gửi đăng ký"}
      </button>
    </form>
  );
}
