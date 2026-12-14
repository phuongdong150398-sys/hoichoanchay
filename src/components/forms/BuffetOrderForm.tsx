"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import {
  buffetOrderSchema,
  type BuffetOrderInput,
} from "@/lib/validation/registrations";

export function BuffetOrderForm() {
  const [createdOrder, setCreatedOrder] = useState<{
    orderCode: string;
    totalAmountVnd: number;
    message: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BuffetOrderInput>({
    resolver: zodResolver(buffetOrderSchema),
    defaultValues: {
      adultQuantity: 1,
      childQuantity: 0,
    },
  });

  const adultQuantity = Number(watch("adultQuantity") || 0);
  const estimatedTotal = Math.max(0, adultQuantity) * 399_000;

  const onSubmit = async (data: BuffetOrderInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/register/buffet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        orderCode?: string;
        totalAmountVnd?: number;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setServerError(
          json.error ?? "Không thể tạo đơn đặt vé. Vui lòng thử lại."
        );
        return;
      }
      setCreatedOrder({
        orderCode: json.orderCode ?? "",
        totalAmountVnd: json.totalAmountVnd ?? 0,
        message: json.message ?? "Đã tạo đơn đặt vé.",
      });
    } catch {
      setServerError("Lỗi kết nối máy chủ. Vui lòng thử lại sau.");
    }
  };

  if (createdOrder) {
    return (
      <div className="border border-forest/20 bg-white p-8 sm:p-10">
        <div className="flex items-start gap-3 text-forest">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Đã tạo đơn đặt vé: {createdOrder.orderCode}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {createdOrder.message}
            </p>
            <p className="mt-3 text-base font-semibold text-forest">
              Tổng tiền (tính toán từ máy chủ):{" "}
              {createdOrder.totalAmountVnd.toLocaleString("vi-VN")} VNĐ
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setCreatedOrder(null);
            reset();
          }}
          className="mt-6 border border-forest bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-forest-dark"
        >
          Đặt thêm đơn mới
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
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
        <span>
          <strong>Giá vé Buffet: 399.000 VNĐ / người.</strong> Chính sách vé
          trẻ em và tài khoản nhận thanh toán chính thức đang được Ban Tổ chức
          cập nhật. Tổng tiền thanh toán cuối cùng luôn được tính toán và xác
          thực trên máy chủ.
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
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Họ và tên *
          </label>
          <input
            id="fullName"
            type="text"
            {...register("fullName")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="Nguyễn Văn A"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.fullName.message}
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

        <div className="sm:col-span-2">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Email nhận vé điện tử (tùy chọn)
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="email@example.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adultQuantity"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Số lượng vé người lớn *
          </label>
          <input
            id="adultQuantity"
            type="number"
            min={0}
            max={50}
            {...register("adultQuantity")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
          />
          {errors.adultQuantity && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.adultQuantity.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="childQuantity"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Số lượng vé trẻ em (theo chính sách vé)
          </label>
          <input
            id="childQuantity"
            type="number"
            min={0}
            max={50}
            {...register("childQuantity")}
            className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-xs font-semibold uppercase tracking-wider text-ink"
        >
          Ghi chú đơn hàng
        </label>
        <textarea
          id="notes"
          rows={3}
          {...register("notes")}
          className="mt-2 w-full border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
          placeholder="Ghi chú dị ứng thực phẩm hoặc yêu cầu hỗ trợ..."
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
            Tôi đồng ý với{" "}
            <Link href="/privacy" className="text-forest underline">
              Chính sách bảo mật
            </Link>{" "}
            và{" "}
            <Link href="/terms" className="text-forest underline">
              Điều khoản vé điện tử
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

      <div className="border border-forest/15 bg-ivory/70 p-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted">Tạm tính ({adultQuantity} vé × 399.000 VNĐ):</span>
          <span className="font-serif text-xl font-semibold text-forest">
            {estimatedTotal.toLocaleString("vi-VN")} VNĐ
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-forest px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-forest-dark disabled:opacity-50 sm:w-auto"
      >
        Đặt vé Buffet (399.000 VNĐ / người)
      </button>
    </form>
  );
}
