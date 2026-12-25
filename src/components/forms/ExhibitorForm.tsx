"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info } from "lucide-react";
import {
  exhibitorRegistrationSchema,
  type ExhibitorRegistrationInput,
} from "@/lib/validation/registrations";

import { INITIAL_BOOTHS } from "@/data/booth-map";

export function ExhibitorForm({
  initialBoothCode = "",
}: {
  initialBoothCode?: string;
}) {
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    message: string;
    data: ExhibitorRegistrationInput;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ExhibitorRegistrationInput>({
    resolver: zodResolver(exhibitorRegistrationSchema),
    defaultValues: {
      boothCount: 1,
      requestedBoothCode: initialBoothCode.toUpperCase(),
      privacyConsent: undefined,
    },
  });

  const onSubmit = async (data: ExhibitorRegistrationInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/register/exhibitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        id?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setServerError(
          json.error ?? "Không thể gửi hồ sơ đăng ký. Vui lòng thử lại."
        );
        return;
      }
      setSubmittedRecord({
        id: json.id ?? "",
        message: json.message ?? "Đã tiếp nhận hồ sơ đăng ký.",
        data,
      });
    } catch {
      setServerError("Lỗi kết nối máy chủ. Vui lòng thử lại sau.");
    }
  };

  if (submittedRecord) {
    return (
      <div className="border border-forest/20 bg-white p-8 sm:p-10">
        <div className="flex items-start gap-3 text-forest">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Đã tiếp nhận hồ sơ đăng ký gian hàng
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {submittedRecord.message}
            </p>
            {submittedRecord.id && (
              <p className="mt-2 text-xs font-mono text-forest">
                Mã hồ sơ: {submittedRecord.id}
              </p>
            )}
          </div>
        </div>

        <dl className="mt-6 grid gap-3 border-t border-forest/10 pt-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase text-muted">Doanh nghiệp</dt>
            <dd className="font-medium text-ink">
              {submittedRecord.data.businessName}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-muted">Người đại diện</dt>
            <dd className="font-medium text-ink">
              {submittedRecord.data.representativeName}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-muted">Số lượng gian hàng</dt>
            <dd className="font-medium text-ink">
              {submittedRecord.data.boothCount} gian hàng
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-muted">Danh mục</dt>
            <dd className="font-medium text-ink">
              {submittedRecord.data.productCategory}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setSubmittedRecord(null);
            reset();
          }}
          className="mt-6 border border-forest bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-forest-dark"
        >
          Đăng ký thêm hồ sơ khác
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 border border-forest/15 bg-white p-6 sm:p-10"
    >
      <div className="flex items-start gap-3 border-l-2 border-gold bg-ivory p-4 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
        <span>
          <strong>Lưu ý quan trọng:</strong> Gửi biểu mẫu đăng ký chỉ ghi nhận
          hồ sơ ở trạng thái <strong>Chờ xác nhận (Pending)</strong>, không
          đồng nghĩa gian hàng đã được giữ chỗ chính thức.{" "}
          <Link href="/so-do-gian-hang" className="font-semibold text-forest underline">
            Xem sơ đồ gian hàng →
          </Link>
        </span>
      </div>

      {serverError && (
        <div className="border border-red-300 bg-red-50 p-4 text-xs text-red-800">
          {serverError}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="businessName"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Tên doanh nghiệp / Thương hiệu *
          </label>
          <input
            id="businessName"
            type="text"
            {...register("businessName")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="VD: Bếp Chay Quảng Trị"
          />
          {errors.businessName && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.businessName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="representativeName"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Người đại diện *
          </label>
          <input
            id="representativeName"
            type="text"
            {...register("representativeName")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="Họ và tên người liên hệ"
          />
          {errors.representativeName && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.representativeName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Số điện thoại *
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="0989 631 186"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Email liên hệ *
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="contact@thuonghieu.vn"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="productCategory"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Danh mục sản phẩm *
          </label>
          <select
            id="productCategory"
            {...register("productCategory")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
          >
            <option value="">-- Chọn danh mục --</option>
            <option value="Ẩm thực thuần chay">Ẩm thực thuần chay</option>
            <option value="Đặc sản địa phương & OCOP">
              Đặc sản địa phương & OCOP
            </option>
            <option value="Nông sản sạch">Nông sản sạch</option>
            <option value="Sản phẩm thân thiện môi trường">
              Sản phẩm thân thiện môi trường
            </option>
            <option value="Khác">Khác</option>
          </select>
          {errors.productCategory && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.productCategory.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="boothCount"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Số lượng gian hàng dự kiến *
          </label>
          <input
            id="boothCount"
            type="number"
            min={1}
            max={10}
            {...register("boothCount")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
          />
          {errors.boothCount && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.boothCount.message}
            </p>
          )}
        </div>
      </div>

        <div>
          <label
            htmlFor="requestedBoothCode"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Mã gian hàng quan tâm (tùy chọn)
          </label>
          <select
            id="requestedBoothCode"
            {...register("requestedBoothCode")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
          >
            <option value="">-- Ban Tổ chức sắp xếp --</option>
            {INITIAL_BOOTHS.filter(
              (b) => b.status === "available" || b.status === "pending"
            ).map((b) => (
              <option key={b.boothCode} value={b.boothCode}>
                Gian {b.boothCode} ({b.widthM}×{b.depthM}m)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="supportRequirements"
          className="block text-xs font-semibold uppercase tracking-wider text-ink"
        >
          Nhu cầu hỗ trợ (điện, nước, thiết bị...)
        </label>
        <input
          id="supportRequirements"
          type="text"
          {...register("supportRequirements")}
          className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
          placeholder="VD: Cần nguồn điện 220V cho bếp từ..."
        />
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-xs font-semibold uppercase tracking-wider text-ink"
        >
          Ghi chú thêm
        </label>
        <textarea
          id="notes"
          rows={3}
          {...register("notes")}
          className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
          placeholder="Mô tả ngắn sản phẩm trưng bày..."
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            {...register("privacyConsent")}
            className="mt-1 h-4 w-4 accent-forest"
          />
          <span>
            Tôi đồng ý cung cấp thông tin để Ban Tổ chức liên hệ tư vấn và xử lý
            hồ sơ gian hàng theo{" "}
            <Link href="/privacy" className="text-forest underline">
              Chính sách bảo mật
            </Link>
            .
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1.5 text-xs text-red-700">
            {errors.privacyConsent.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-forest px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-forest-dark disabled:opacity-50 sm:w-auto"
      >
        Gửi hồ sơ đăng ký gian hàng
      </button>
    </form>
  );
}
