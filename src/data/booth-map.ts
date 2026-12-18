export type BoothStatus =
  | "available"
  | "pending"
  | "reserved"
  | "occupied"
  | "unavailable";

export interface BoothItem {
  id: string;
  boothCode: string;
  boothGroup: "A" | "B" | "SPECIAL";
  widthM: number;
  depthM: number;
  positionX: number;
  positionY: number;
  status: BoothStatus;
  needsVerification: boolean;
  statusNote: string;
  publicName: string;
  publicCategory: string;
  publicDescription: string;
  publicLogoUrl?: string | null;
  publicImageUrl?: string | null;
  isPublicProfile: boolean;
}

export const BOOTH_STATUS_META: Record<
  BoothStatus,
  { label: string; colorClass: string; fillHex: string; strokeHex: string }
> = {
  available: {
    label: "Còn trống",
    colorClass: "border-emerald-600 bg-emerald-50 text-emerald-900",
    fillHex: "#244D38",
    strokeHex: "#D9B86C",
  },
  pending: {
    label: "Chờ xác nhận BTC",
    colorClass: "border-amber-500 bg-amber-50 text-amber-900",
    fillHex: "#6F9569",
    strokeHex: "#E9E1D2",
  },
  reserved: {
    label: "Đã đăng ký",
    colorClass: "border-red-600 bg-red-50 text-red-900",
    fillHex: "#9C523B",
    strokeHex: "#F4F0E5",
  },
  occupied: {
    label: "Đang sử dụng",
    colorClass: "border-slate-600 bg-slate-100 text-slate-900",
    fillHex: "#334155",
    strokeHex: "#CBD5E1",
  },
  unavailable: {
    label: "Không khả dụng",
    colorClass: "border-stone-400 bg-stone-100 text-stone-700",
    fillHex: "#777D73",
    strokeHex: "#D6D3D1",
  },
};

/**
 * Initial booth coordinates mapped directly from the customer's reference layout:
 * - Top street: Đường Quang Trung
 * - Top center: Cổng vào chính (Hội chợ Ẩm thực Thuần chay)
 * - Right of gate: Bảo vệ
 * - Bottom center: Bảo tàng Quảng Trị
 * - Bottom right: Khu sơ chế
 * Note: 1B, 4B, 5B are marked "Đã đăng ký" on the reference image (retained as
 * provisional `reserved` needing organizer verification). Unmarked booths default
 * to `pending` ("Chờ xác nhận BTC") rather than assuming all are open.
 * `1BM` is retained with an explicit verification notice.
 */
export const INITIAL_BOOTHS: BoothItem[] = [
  // Top-left B cluster (8B, 7B, 6B)
  { id: "8B", boothCode: "8B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 90, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "7B", boothCode: "7B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 136, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "6B", boothCode: "6B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 182, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },

  // Top-left B cluster (5B, 4B - marked Đã đăng ký on reference image)
  { id: "5B", boothCode: "5B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 244, positionY: 132, status: "reserved", needsVerification: true, statusNote: "Đánh dấu 'Đã đăng ký' trên sơ đồ tham chiếu — chờ BTC đối chiếu", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "4B", boothCode: "4B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 290, positionY: 132, status: "reserved", needsVerification: true, statusNote: "Đánh dấu 'Đã đăng ký' trên sơ đồ tham chiếu — chờ BTC đối chiếu", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },

  // Top-left B cluster near gate (3B, 2B, 1B - 1B marked Đã đăng ký)
  { id: "3B", boothCode: "3B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 352, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "2B", boothCode: "2B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 398, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "1B", boothCode: "1B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 444, positionY: 132, status: "reserved", needsVerification: true, statusNote: "Đánh dấu 'Đã đăng ký' trên sơ đồ tham chiếu — chờ BTC đối chiếu", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },

  // Top-right A row (1A -> 7A)
  { id: "1A", boothCode: "1A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 700, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "2A", boothCode: "2A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 746, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "3A", boothCode: "3A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 792, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "4A", boothCode: "4A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 838, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "5A", boothCode: "5A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 884, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "6A", boothCode: "6A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 930, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "7A", boothCode: "7A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 976, positionY: 132, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },

  // Right vertical A column (8A -> 12A)
  { id: "8A", boothCode: "8A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 1002, positionY: 222, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "9A", boothCode: "9A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 1002, positionY: 268, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "10A", boothCode: "10A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 1002, positionY: 314, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "11A", boothCode: "11A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 1002, positionY: 360, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "12A", boothCode: "12A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 1002, positionY: 406, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },

  // Inner-right 2x2 A cluster (15A/13A top, 16A/14A bottom)
  { id: "15A", boothCode: "15A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 830, positionY: 342, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "13A", boothCode: "13A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 878, positionY: 342, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "16A", boothCode: "16A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 830, positionY: 390, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "14A", boothCode: "14A", boothGroup: "A", widthM: 3, depthM: 3, positionX: 878, positionY: 390, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },

  // Inner-left B cluster: 1BM + (14B, 15B, 16B)
  { id: "1BM", boothCode: "1BM", boothGroup: "SPECIAL", widthM: 3, depthM: 3, positionX: 256, positionY: 222, status: "pending", needsVerification: true, statusNote: "Nhãn '1BM' trên sơ đồ tham chiếu — cần BTC xác nhận mục đích sử dụng", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "14B", boothCode: "14B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 164, positionY: 292, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "15B", boothCode: "15B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 210, positionY: 292, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "16B", boothCode: "16B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 256, positionY: 292, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },

  // Left vertical B column (9B -> 11B)
  { id: "9B", boothCode: "9B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 90, positionY: 326, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "10B", boothCode: "10B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 90, positionY: 372, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "11B", boothCode: "11B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 90, positionY: 418, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },

  // Bottom-left pair (12B, 13B)
  { id: "12B", boothCode: "12B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 184, positionY: 432, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
  { id: "13B", boothCode: "13B", boothGroup: "B", widthM: 3, depthM: 3, positionX: 230, positionY: 432, status: "pending", needsVerification: true, statusNote: "Chờ BTC xác nhận mở đăng ký", publicName: "", publicCategory: "", publicDescription: "", isPublicProfile: false },
];
