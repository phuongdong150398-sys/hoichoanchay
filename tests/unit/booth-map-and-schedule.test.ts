import { describe, it, expect } from "vitest";
import { INITIAL_BOOTHS } from "@/data/booth-map";
import { FEATURED_ACTIVITIES, SCHEDULE_DAYS } from "@/data/event-content";

describe("Booth Map & 3-Day Schedule Integrity", () => {
  it("contains unique booth codes for 1A-16A, 1B-16B, and 1BM", () => {
    const codes = INITIAL_BOOTHS.map((b) => b.boothCode);
    const unique = new Set(codes);
    expect(unique.size).toBe(codes.length);
    expect(codes.length).toBe(33);

    for (let i = 1; i <= 16; i += 1) {
      expect(unique.has(`${i}A`)).toBe(true);
      expect(unique.has(`${i}B`)).toBe(true);
    }
    expect(unique.has("1BM")).toBe(true);
  });

  it("marks 1B, 4B, 5B as provisional reserved and does not default unmarked booths to available", () => {
    for (const code of ["1B", "4B", "5B"]) {
      const booth = INITIAL_BOOTHS.find((b) => b.boothCode === code);
      expect(booth?.status).toBe("reserved");
      expect(booth?.needsVerification).toBe(true);
    }
    const unmarked = INITIAL_BOOTHS.filter(
      (b) => !["1B", "4B", "5B"].includes(b.boothCode)
    );
    expect(unmarked.every((b) => b.status === "pending")).toBe(true);
  });

  it("matches official 3-day schedule themes and marks Đêm hội ngộ xanh tentative", () => {
    expect(SCHEDULE_DAYS).toHaveLength(3);
    expect(SCHEDULE_DAYS[0]?.themeName).toBe("GIEO MẦM");
    expect(SCHEDULE_DAYS[1]?.themeName).toBe("LAN TỎA");
    expect(SCHEDULE_DAYS[2]?.themeName).toBe("KẾT NỐI");

    const day2Night = SCHEDULE_DAYS[1]?.slots.find((s) =>
      s.title.includes("Đêm hội ngộ xanh")
    );
    expect(day2Night?.isTentative).toBe(true);
  });

  it("excludes deprecated activities from FEATURED_ACTIVITIES", () => {
    const slugs = FEATURED_ACTIVITIES.map((a) => a.slug);
    expect(slugs).not.toContain("banh-loc-que-huong");
    expect(slugs).not.toContain("ao-dai-viet-sac-xuan");
    expect(slugs).not.toContain("quang-tri-buoc-chan-xanh");
    expect(slugs).toContain("khai-mac-van-nghe-ao-dai-doan-trang");
    expect(slugs).toContain("banh-mi-yeu-thuong-va-workshop-xanh");
    expect(slugs).toContain("workshop-danh-thuc-sinh-khi");
  });
});
