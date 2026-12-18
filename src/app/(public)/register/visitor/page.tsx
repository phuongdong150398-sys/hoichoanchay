"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  visitorRegistrationSchema,
  type VisitorRegistrationInput,
} from "@/lib/validation/registrations";
import { QRDisplay } from "@/components/ticketing/QRDisplay";

export default function RegisterVisitorPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    registrationCode: string;
    status: string;
    ticket?: { ticketCode: string; qrToken: string } | null;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<VisitorRegistrationInput>({
    resolver: zodResolver(visitorRegistrationSchema),
    defaultValues: {
      attendanceDate: "2026-12-31",
      attendeeCount: 1,
    },
  });

  const onSubmit = async (data: VisitorRegistrationInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/register/visitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        registrationCode?: string;
        status?: string;
        ticket?: { ticketCode: string; qrToken: string } | null;
        error?: string;
      };
      if (!res.ok) {
        setServerError(json.error ?? "Không thể gửi đăng ký.");
        return;
      }
      setResult({
        registrationCode: json.registrationCode ?? "",
        status: json.status ?? "confirmed",
        ticket: json.ticket ?? null,
      });
    } catch {
      setServerError("Lỗi kết nối máy chủ.");
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Miễn phí vé tham quan • 31/12/2026 – 02/01/2027"
        title="Đăng ký Tham gia Lễ hội"
        description="Đăng ký trước thông tin tham quan tại Khu vực Bảo tàng Quảng Trị, đường Quang Trung để Ban Tổ chức đón tiếp chu đáo."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {result ? (
            <div className="border border-forest/20 bg-white p-8">
              <div className="flex items-start gap-3 text-forest">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    Đăng ký tham gia thành công!
                  </h2>
                  <p className="mt-1 font-mono text-xs text-forest">
                    Mã đăng ký: {result.registrationCode}
                  </p>
                </div>
              </div>

              {result.ticket && (
                <div className="mt-6 border-t border-forest/10 pt-6">
                  <p className="mb-3 text-sm font-semibold text-ink">
                    Mã QR Check-in tham quan của bạn:
                  </p>
                  <QRDisplay
                    qrToken={result.ticket.qrToken}
                    ticketCode={result.ticket.ticketCode}
                  />
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  reset();
                }}
                className="mt-6 cursor-pointer bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Đăng ký thêm
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5 border border-forest/15 bg-white p-6 sm:p-10"
            >
              {serverError && (
                <div className="border border-red-300 bg-red-50 p-4 text-xs text-red-800">
                  {serverError}
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Họ và tên *
                  </label>
                  <input
                    {...register("fullName")}
                    className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2.5 text-sm"
                    placeholder="Nguyễn Văn A"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    {...register("phone")}
                    className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2.5 text-sm"
                    placeholder="0984 283 607"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Email (tùy chọn)
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2.5 text-sm"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Ngày dự kiến tham dự *
                  </label>
                  <select
                    {...register("attendanceDate")}
                    className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2.5 text-sm"
                  >
                    <option value="2026-12-31">
                      31/12/2026 — Ngày 01: Gieo Mầm
                    </option>
                    <option value="2027-01-01">
                      01/01/2027 — Ngày 02: Lan Tỏa
                    </option>
                    <option value="2027-01-02">
                      02/01/2027 — Ngày 03: Kết Nối
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Số lượng khách *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    {...register("attendeeCount")}
                    className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase">
                  Ghi chú
                </label>
                <textarea
                  rows={2}
                  {...register("notes")}
                  className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-muted">
                  <input
                    type="checkbox"
                    {...register("privacyConsent")}
                    className="mt-0.5 h-4 w-4 accent-forest"
                  />
                  <span>
                    Tôi đồng ý cho Ban Tổ chức xử lý thông tin theo{" "}
                    <Link href="/privacy" className="text-forest underline">
                      Chính sách bảo mật
                    </Link>
                    .
                  </span>
                </label>
                {errors.privacyConsent && (
                  <p className="mt-1 text-xs text-red-700">
                    {errors.privacyConsent.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer bg-forest px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-forest-dark disabled:opacity-50"
              >
                {isSubmitting ? "Đang gửi..." : "Xác nhận đăng ký tham gia"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
