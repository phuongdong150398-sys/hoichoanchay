"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, AlertCircle } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        "Chưa cấu hình biến môi trường Supabase (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY)."
      );
      return;
    }

    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (authError) {
      setError("Email hoặc mật khẩu không chính xác.");
      return;
    }

    // Verify server-side session & role before navigating
    const healthRes = await fetch("/api/admin/me").catch(() => null);
    if (healthRes && healthRes.status === 403) {
      setError(
        "Tài khoản đăng nhập đúng nhưng chưa được cấp quyền Quản trị (user_roles) hoặc chưa chạy SQL GRANT quyền bảng trên Supabase."
      );
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-forest-dark px-4">
      <div className="w-full max-w-md border border-gold/30 bg-ivory p-8 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
          <Lock className="h-4 w-4 text-gold-dark" />
          <span>GENKAN VEGAN • ADMIN</span>
        </div>

        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink">
          Đăng nhập Quản trị
        </h1>
        <p className="mt-2 text-sm text-muted">
          Dành cho Ban Tổ chức, nhân sự điều phối và bộ phận check-in sự kiện.
        </p>

        {error && (
          <div className="mt-5 flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs text-red-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-ink"
            >
              Email tài khoản
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border border-forest/20 bg-white px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
              placeholder="admin@genkanvegan.vn"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold uppercase tracking-wider text-ink"
            >
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border border-forest/20 bg-white px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-forest px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-forest-dark disabled:opacity-50"
          >
            {loading ? "Đang xác thực..." : "Đăng nhập hệ thống"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-forest/10 pt-5 text-xs">
          <Link
            href="/"
            className="font-semibold uppercase tracking-wider text-forest hover:underline"
          >
            ← Trang chủ
          </Link>
          <Link
            href="/admin/forgot-password"
            className="font-semibold text-muted hover:text-forest"
          >
            Quên mật khẩu?
          </Link>
        </div>
      </div>
    </div>
  );
}
