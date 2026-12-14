# Design System Master — GENKAN VEGAN: VEGAN FOOD FAIR 2027
> Phong cách: **Lễ Hội Ẩm Thực Thuần Chay Đậm Bản Sắc Việt (Vietnamese Heritage × Botanical Editorial)**

## 1. Triết lý Thẩm mỹ (Aesthetic Direction)
- Kết hợp sự trang nhã của tạp chí ẩm thực quốc tế (**Editorial Luxury**) với chất liệu văn hóa truyền thống Việt Nam (**Sen Việt, Tre Trúc, Sơn Mài & Triện Lễ Hội**).
- Tạo cảm giác **an nhiên, thuần khiết, ấm áp tình quê hương Quảng Trị**, tránh hoàn toàn sự sặc sỡ công nghiệp, gradient rẻ tiền hay bo tròn đại trà.

## 2. Hệ thống Màu sắc (Color Tokens)
| Token | Hex | Vai trò |
| :--- | :--- | :--- |
| `--color-forest` | `#244D38` | Xanh rừng sâu — nền chủ đạo Hero, Buffet, nút chính |
| `--color-forest-dark` | `#173325` | Xanh sơn mài đậm — độ sâu chiều không gian & Footer |
| `--color-sage` | `#6F9569` | Xanh lá non — nhãn phụ, chỉ mục, điểm nhấn thiên nhiên |
| `--color-ivory` | `#F4F0E5` | Trắng ngà giấy dó — nền trang đọc thư thái |
| `--color-beige` | `#E9E1D2` | Be lụa tơ tằm — phân tách khu vực nhịp điệu |
| `--color-gold` | `#D9B86C` | Vàng đồng lễ hội — đường chỉ mảnh, viền triện, nhấn tiêu đề |
| `--color-terracotta` | `#9C523B` | Nâu gốm đất nung (điểm nhấn văn hóa truyền thống phụ) |
| `--color-ink` | `#202820` | Chữ chính (độ tương phản > 11:1 trên nền `#F4F0E5`) |
| `--color-muted` | `#5F665C` | Chữ phụ (đạt chuẩn WCAG AA >= 4.5:1 trên nền `#F4F0E5`) |

## 3. Kiểu chữ Tiếng Việt (Typography)
- **Display Serif**: `Cormorant Garamond` (nét thanh mảnh, trang trọng, hợp thơ ca & ẩm thực di sản) kết hợp `Playfair Display`.
- **UI & Body Sans**: `Be Vietnam Pro` (tối ưu dấu tiếng Việt, rõ ràng ở mọi kích thước).

## 4. Họa tiết Văn hóa Việt Nam (Pure SVG Motifs)
- **Hoa Sen Cách Điệu (`LotusDivider`)**: Phân tách giữa các chương nội dung lớn.
- **Khung Viền Sơn Mài & Triện (`HeritageFrame` / `FestivalSeal`)**: Viền mảnh 2 lớp kết hợp dấu triện vuông chữ Việt.
- **Họa tiết Mây/Sóng Lệch (`HeritagePattern`)**: Nền mờ 4–6% tạo chiều sâu giấy dó thủ công.

## 5. Quy tắc Tương tác & Trợ năng (Pre-Delivery Checklist)
- Không dùng emoji thay thế icon; 100% dùng Lucide SVG hoặc SVG văn hóa tự vẽ.
- Mọi nút bấm & thẻ tương tác có `cursor-pointer` và `focus-visible` rõ ràng.
- Tôn trọng `prefers-reduced-motion`.
- Độ tương phản chữ tối thiểu `4.5:1` trên cả nền sáng (`#F4F0E5`) và nền tối (`#244D38`).
