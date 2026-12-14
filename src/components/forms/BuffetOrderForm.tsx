"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Minus, Plus, Ticket } from "lucide-react";
import {
  buffetOrderSchema,
  type BuffetOrderInput,
} from "@/lib/validation/registrations";

export interface BuffetFormConfigProps {
  isOpen: boolean;
  adultPriceVnd: number;
  adultActive: boolean;
  childPriceVnd: number;
  childActive: boolean;
  remainingSeats: number | null;
}

export function BuffetOrderForm({
  isOpen,
  adultPriceVnd,
  adultActive,
  childPriceVnd,
  childActive,
  remainingSeats,
}: BuffetFormConfigProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BuffetOrderInput>({
    resolver: zodResolver(buffetOrderSchema),
    defaultValues: {
      adultQuantity: adultActive ? 1 : 0,
      childQuantity: 0,
    },
  });

  const adultQuantity = Number(watch("adultQuantity") || 0);
  const childQuantity = Number(watch("childQuantity") || 0);
  const estimatedTotal =
    (adultActive ? Math.max(0, adultQuantity) * adultPriceVnd : 0) +
    (childActive ? Math.max(0, childQuantity) * childPriceVnd : 0);

  const soldOut = remainingSeats !== null && remainingSeats <= 0;

  const stepQty = (field: "adultQuantity" | "childQuantity", delta: number) => {
    const current = field === "adultQuantity" ? adultQuantity : childQuantity;
    const next = Math.min(50, Math.max(0, current + delta));
    setValue(field, next, { shouldValidate: true });
  };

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
        customerPhone?: string;
        error?: string;
      };
      if (!res.ok || !json.orderCode) {
        setServerError(
          json.error ?? "Không thể tạo đơn đặt vé. Vui lòng thử lại."
        );
        return;
      }

      router.push(
        `/register/buffet/order/${encodeURIComponent(
          json.orderCode
        )}?phone=${encodeURIComponent(json.customerPhone || data.phone)}`
      );
    } catch {
      setServerError("Lỗi kết nối máy chủ. Vui lòng thử lại sau.");
    }
  };

  if (!isOpen || !adultActive) {
    return (
      <div className="border border-gold/50 bg-white p-8">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Cổng đặt vé Buffet đang tạm đóng
        </h2>
        <p className="mt-2 text-sm text-muted">
          Ban Tổ chức đang cập nhật thông tin vé. Bạn có thể tra cứu vé đã đặt
          tại trang{" "}
          <Link href="/tickets/lookup" className="font-semibold text-forest underline">
            Tra cứu vé điện tử
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 border border-forest/15 bg-white p-6 sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-forest/10 pb-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Đặt vé Đại tiệc Buffet
          </h2>
          <p className="text-xs text-muted">
            Thanh toán VietQR • Cấp vé điện tử QR riêng từng vé
          </p>
        </div>
        <Ticket className="h-6 w-6 text-forest" />
      </div>

      {remainingSeats !== null && (
        <div
          className={`flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold ${
            soldOut
              ? "border-red-300 bg-red-50 text-red-800"
              : "border-forest/20 bg-ivory text-forest"
          }`}
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>
            {soldOut
              ? "Đã hết suất Buffet cho đợt mở bán này."
              : `Còn lại ${remainingSeats} suất Buffet khả dụng`}
          </span>
        </div>
      )}

      {serverError && (
        <div className="border border-red-300 bg-red-50 p-4 text-xs text-red-800">
          {serverError}
        </div>
      )}

      {/* Ticket Stepper Controls */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border border-forest/15 bg-ivory/50 p-4">
          <div>
            <p className="text-sm font-semibold text-ink">Vé Người lớn</p>
            <p className="text-xs font-semibold text-forest">
              {adultPriceVnd.toLocaleString("vi-VN")} VNĐ / vé
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepQty("adultQuantity", -1)}
              aria-label="Giảm số vé người lớn"
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-forest/25 bg-white hover:bg-beige"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <input
              id="adultQuantity"
              type="number"
              min={0}
              max={50}
              {...register("adultQuantity")}
              className="w-12 border border-forest/20 bg-white py-1 text-center text-sm font-semibold"
            />
            <button
              type="button"
              onClick={() => stepQty("adultQuantity", 1)}
              aria-label="Tăng số vé người lớn"
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-forest/25 bg-white hover:bg-beige"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        {errors.adultQuantity && (
          <p className="text-xs text-red-700">{errors.adultQuantity.message}</p>
        )}

        {childActive && (
          <div className="flex items-center justify-between border border-forest/15 bg-ivory/50 p-4">
            <div>
              <p className="text-sm font-semibold text-ink">Vé Trẻ em</p>
              <p className="text-xs font-semibold text-forest">
                {childPriceVnd.toLocaleString("vi-VN")} VNĐ / vé
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepQty("childQuantity", -1)}
                aria-label="Giảm số vé trẻ em"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-forest/25 bg-white hover:bg-beige"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <input
                id="childQuantity"
                type="number"
                min={0}
                max={50}
                {...register("childQuantity")}
                className="w-12 border border-forest/20 bg-white py-1 text-center text-sm font-semibold"
              />
              <button
                type="button"
                onClick={() => stepQty("childQuantity", 1)}
                aria-label="Tăng số vé trẻ em"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-forest/25 bg-white hover:bg-beige"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Customer Info */}
      <div className="grid gap-4 sm:grid-cols-2">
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
            className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="Nguyễn Văn A"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700">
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
            className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="0989 631 186"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Email (tùy chọn)
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
            placeholder="email@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-xs font-semibold uppercase tracking-wider text-ink"
        >
          Ghi chú (dị ứng thực phẩm, yêu cầu ghế...)
        </label>
        <textarea
          id="notes"
          rows={2}
          {...register("notes")}
          className="mt-1.5 w-full border border-forest/20 bg-ivory/40 px-3.5 py-2 text-sm text-ink focus:border-forest focus:outline-none"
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
          <p className="mt-1 text-xs text-red-700">
            {errors.privacyConsent.message}
          </p>
        )}
      </div>

      <div className="border border-forest/20 bg-ivory p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted">Tổng thanh toán:</span>
          <span className="font-serif text-2xl font-semibold text-forest">
            {estimatedTotal.toLocaleString("vi-VN")} VNĐ
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || soldOut}
        className="w-full cursor-pointer bg-forest px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-forest-dark disabled:opacity-50"
      >
        {isSubmitting ? "Đang tạo đơn & mã VietQR..." : "Đặt vé & Lấy mã thanh toán VietQR"}
      </button>
    </form>
  );
}
