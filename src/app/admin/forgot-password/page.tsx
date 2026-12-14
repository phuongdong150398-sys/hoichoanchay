"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Chưa cấu hình biến môi trường Supabase.");
      return;
    }

    setLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/admin/login`,
      }
    );
    setLoading(false);

    if (resetError) {
      setError("Không thể gửi email khôi phục mật khẩu.");
      return;
    }
    setSent(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-forest-dark px-4">
      <div className="w-full max-w-md border border-gold/30 bg-ivory p-8 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
          <Mail className="h-4 w-4 text-gold-dark" />
          <span>GENKAN VEGAN • KHÔI PHỤC TÀI KHOẢN</span>
        </div>

        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink">
          Quên mật khẩu
        </h1>
        <p className="mt-2 text-sm text-muted">
          Nhập email quản trị để nhận liên kết đặt lại mật khẩu từ Supabase Auth.
        </p>

        {sent ? (
          <div className="mt-6 flex items-start gap-2.5 border border-green-600 bg-green-50 p-4 text-xs text-green-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Đã gửi hướng dẫn khôi phục mật khẩu tới <strong>{email}</strong>.
            </span>
          </div>
        ) : (
          <form onSubmit={handleReset} className="mt-6 space-y-5">
            {error && (
              <div className="flex items-start gap-2 border border-red-300 bg-red-50 p-3 text-xs text-red-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div>
              <label
                htmlFor="reset-email"
                className="block text-xs font-semibold uppercase tracking-wider text-ink"
              >
                Email tài khoản
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full border border-forest/20 bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                placeholder="admin@genkanvegan.vn"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-forest px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-forest-dark disabled:opacity-50"
            >
              {loading ? "Đang gửi..." : "Gửi liên kết đặt lại mật khẩu"}
            </button>
          </form>
        )}

        <div className="mt-6 border-t border-forest/10 pt-5 text-center">
          <Link
            href="/admin/login"
            className="text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
          >
            ← Quay lại đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
}
