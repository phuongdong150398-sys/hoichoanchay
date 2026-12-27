import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  ExhibitorDirectoryClient,
  type PublicExhibitorEntry,
} from "@/components/exhibitors/ExhibitorDirectoryClient";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Danh sách Gian hàng Ẩm thực thuần chay & Sản phẩm xanh",
  description:
    "Tra cứu danh sách đơn vị tham gia Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị: ẩm thực thuần chay, sản phẩm xanh, OCOP và đặc sản địa phương.",
  alternates: {
    canonical: "/gian-hang",
  },
};

export default async function ExhibitorDirectoryPage() {
  let confirmedExhibitors: PublicExhibitorEntry[] = [];

  const supabase = await createSupabaseServerClient();
  if (supabase) {
    const { data: boothRows } = await supabase
      .from("booths")
      .select(
        "id, booth_code, booth_group, booth_status, public_name, public_category, public_description, public_logo_url, public_image_url, is_public_profile"
      )
      .eq("is_public_profile", true)
      .in("booth_status", ["reserved", "occupied"])
      .order("booth_code");

    if (boothRows && boothRows.length > 0) {
      confirmedExhibitors = boothRows
        .filter((b) => Boolean(b.public_name?.trim()))
        .map((b) => ({
          id: b.id,
          brandName: b.public_name,
          boothCode: b.booth_code,
          category: b.public_category || "Ẩm thực thuần chay",
          description:
            b.public_description ||
            "Đơn vị tham gia Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027.",
          locationLabel: `Khu vực Nhóm ${b.booth_group} — Bảo tàng Quảng Trị`,
          logoUrl: b.public_logo_url,
          imageUrl: b.public_image_url,
        }));
    }
  }

  return (
    <>
      <PageHeader
        eyebrow={`${SITE_CONFIG.dateRangeLabel} • Quy mô 30 gian hàng (3m × 3m)`}
        title="Danh sách Gian hàng Hội chợ"
        description="Không gian ẩm thực thuần chay, sản phẩm xanh, sản phẩm OCOP và đặc sản địa phương tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới."
        isTentative={confirmedExhibitors.length === 0}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ExhibitorDirectoryClient exhibitors={confirmedExhibitors} />
        </div>
      </section>
    </>
  );
}
