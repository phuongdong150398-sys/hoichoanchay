import { describe, it, expect } from "vitest";
import { INITIAL_BOOTHS } from "@/data/booth-map";
import { FEATURED_ACTIVITIES, SCHEDULE_DAYS } from "@/data/event-content";
import { ACTIVITY_PROFILES } from "@/data/activity-profiles";
import { OFFICIAL_NEWS_ARTICLES } from "@/data/news";
import { BUFFET_PROMO_CONFIG, isPromoActive } from "@/data/promotion";
import { MASCOT_OFFICIAL } from "@/data/branding";
import { PRESS_ARTICLES } from "@/data/press";
import { AVATAR_CAMPAIGN } from "@/data/avatar-campaign";
import {
  BUFFET_MENU_CATEGORIES,
  OFFICIAL_BUFFET_INFO,
  OFFICIAL_PUBLICATIONS,
} from "@/data/official-buffet";

describe("V3 Vegan Food Fair 2027 Integrity", () => {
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

  it("matches official 3-day schedule and confirmed 17:00-20:00 Buffet slot on 02/01/2027", () => {
    expect(SCHEDULE_DAYS).toHaveLength(3);
    expect(SCHEDULE_DAYS[0]?.themeName).toBe("GIEO MẦM");
    expect(SCHEDULE_DAYS[1]?.themeName).toBe("LAN TỎA");
    expect(SCHEDULE_DAYS[2]?.themeName).toBe("KẾT NỐI");

    const day3Buffet = SCHEDULE_DAYS[2]?.slots.find((s) =>
      s.title.includes("Đại tiệc Buffet Thuần chay")
    );
    expect(day3Buffet?.startTime).toBe("17:00");
    expect(day3Buffet?.endTime).toBe("20:00");
    expect(day3Buffet?.isTentative).toBe(false);

    const openingDay = SCHEDULE_DAYS[0];
    expect(openingDay?.slots).toHaveLength(7);
    expect(openingDay?.slots.map((s) => s.startTime)).toEqual([
      "17:30",
      "18:00",
      "18:15",
      "18:35",
      "18:45",
      "18:55",
      "19:00",
    ]);
    const ritualSlot = openingDay?.slots.find((s) => s.startTime === "18:45");
    expect(ritualSlot?.title).toBe("Nghi thức Thắp sáng thịnh vượng");
    expect(ritualSlot?.isHighlight).toBe(true);
  });

  it("preserves 6 official activity groups, official mascot story, press link and pending avatar URL rule", () => {
    expect(FEATURED_ACTIVITIES).toHaveLength(6);
    expect(ACTIVITY_PROFILES).toHaveLength(6);
    expect(OFFICIAL_NEWS_ARTICLES).toHaveLength(10);

    expect(MASCOT_OFFICIAL.title).toBe("LỘC LỌC – MẦM XANH CỦA HÒA BÌNH");
    expect(PRESS_ARTICLES[0]?.url).toBe(
      "https://baoquangtri.vn/xa-hoi/202612/ra-mat-hoi-cho-am-thuc-thuan-chay-vegan-food-fair-2027-9ea1973/"
    );
    expect(AVATAR_CAMPAIGN.khunghinhUrl).toBe(
      "https://khunghinh.net/p/hoichoamthucthuanchay"
    );
    expect(AVATAR_CAMPAIGN.frameImageSrc).toBe(
      "/images/branding/avatar-frame-khunghinh.png"
    );
  });

  it("enforces Mua 5 Tang 1 promo expiry after 30/12/2026 23:59:59+07:00", () => {
    expect(BUFFET_PROMO_CONFIG.endsAtIso).toBe("2026-12-30T23:59:59+07:00");
    expect(isPromoActive(new Date("2026-12-27T19:00:00+07:00").getTime())).toBe(
      true
    );
    expect(isPromoActive(new Date("2026-12-31T00:00:01+07:00").getTime())).toBe(
      false
    );
  });

  it("stores official 129,000 VND adult & 59,000 VND child ticket prices and 41 menu items", () => {
    expect(OFFICIAL_BUFFET_INFO.adultTicket.priceVnd).toBe(129000);
    expect(OFFICIAL_BUFFET_INFO.childTicket.priceVnd).toBe(59000);

    const totalItems = BUFFET_MENU_CATEGORIES.reduce(
      (sum, c) => sum + c.items.length,
      0
    );
    expect(totalItems).toBe(41);
    expect(OFFICIAL_PUBLICATIONS).toHaveLength(4);
  });
});
