# BÁO CÁO ĐỐI SOÁT HÌNH ẢNH & DANH SÁCH YÊU CẦU THIẾT KẾ BỔ SUNG
**Dự án:** Hội chợ Ẩm thực Thuần chay — **VEGAN FOOD FAIR 2027** (`GENKAN VEGAN`)  
**Website:** `https://hoichoamthuc.vercel.app`  
**Ngày kiểm tra mã nguồn:** `28/12/2026`

---

## PHẦN 1 — HIỆN TRẠNG TRÙNG LẶP & THIẾU HÌNH ẢNH TRONG MÃ NGUỒN

Qua rà soát toàn bộ thư mục `public/images/` và mọi đường dẫn ảnh đang gọi trong `src/`:

### 1.1. Các hình ảnh đang bị dùng trùng lặp ở nhiều mục khác nhau

| File ảnh hiện tại | Số lần dùng trùng | Các mục đang dùng chung | Vấn đề |
| :--- | :---: | :--- | :--- |
| `/images/gallery-06-checkin.jpg` | **7 nơi** | Hoạt động 03 (*Lan tỏa yêu thương*), Hồ sơ *Bánh mì yêu thương*, Hồ sơ *Vẽ tranh Vì Hòa Bình*, Lịch trình ngày 01/01 (*Thiện nguyện* & *Vẽ tranh* nằm cạnh nhau), Tin tức #9, Gallery #6 | Cả hoạt động phát bánh mì, vẽ tranh trẻ em và thiện nguyện đều hiển thị giống hệt một ảnh |
| `/images/gallery-03-buffet.jpg` | **6 nơi** | Hoạt động 04 (*Kết nối cộng đồng*), Hồ sơ *Workshop Gian bếp xanh*, Lịch trình ngày 01/01 (*Kết nối cộng đồng*), Tin tức #10, Trang Buffet, Gallery | Workshop nấu ăn (*Gian bếp xanh*) đang phải mượn ảnh mâm Buffet |
| `/images/official/official-buffet-ticket-pricing.webp` | **6 nơi** | Hero highlight Buffet, Section *Ưu đãi Mua 5 tặng 1*, Trang `/dat-ve`, Trang `/register/buffet`, Tin tức #3/#4, Schema JSON-LD | Section & bài tin **Ưu đãi Mua 5 tặng 1** chưa có banner khuyến mãi riêng |
| `/images/story-quang-tri.jpg` | **4 nơi** | Section *Giới thiệu hội chợ*, Lịch trình *Đánh thức sinh khí*, Tin tức #2, Card **Báo chí & Truyền thông** | Tin Báo Quảng Trị đang mượn ảnh concept thay vì ảnh chụp thực tế lễ ra mắt |
| `/images/activity-03-yoga.jpg` | **4 nơi** | Hoạt động 05 (*Đánh thức sinh khí*), Hồ sơ *Đánh thức sinh khí*, Lịch trình *Yoga cộng đồng*, Tin tức #6 | Chưa phân tách ảnh cho *Workshop dinh dưỡng – vận động* và *Yoga cộng đồng* |
| `/images/hero-banner.jpg` | **4 nơi** | Hero Trang chủ, Lịch trình *Lễ bế mạc*, Tin tức #1 (*Lễ ra mắt*), Schema JSON-LD | Bài *Lễ ra mắt* & *Bế mạc* đang dùng chung banner chính của trang chủ |
| `/images/activity-05-buffet-40-mon.jpg` | **4 nơi** | Hoạt động 06 (*Buffet*), Lịch trình Buffet ngày 02/01, Trang `/buffet-thuan-chay`, Gallery | Dùng chung giữa trang chủ, lịch trình và trang con Buffet |
| `/images/activity-02-ao-dai.jpg` | **3 nơi** | Hoạt động 02 (*Sắc màu văn hóa Việt*), Hồ sơ *Áo dài Đoan Trang*, Tin tức #8 | Dùng chung một ảnh cho cả 3 vị trí về văn hóa & áo dài |
| `/images/gallery-01-khong-gian.jpg` | **2 nơi** | Gallery #1, Tin tức #7 (*Công tác chuẩn bị*) | Đều dùng ảnh concept không gian, chưa có ảnh thi công/khảo sát thực tế |

### 1.2. Các vị trí đang thiếu ảnh gốc hoặc chỉ có ảnh concept tạm thời

1. **Thư viện hình ảnh (`/gallery`):** Hiện 6/6 ảnh đều mang nhãn `isRealEventPhoto: false` (ảnh minh họa/concept), chưa có ảnh chụp thực tế lễ ra mắt ngày `18/12/2026` hoặc công tác chuẩn bị tại Bảo tàng Quảng Trị.
2. **Sơ đồ mặt bằng gốc (`/so-do-hoi-cho`):** Hiện website dùng sơ đồ SVG tương tác (tọa độ chuẩn `3m × 3m`, `8m × 5m`, `10m × 10m`, `25m × 7m`) và dẫn link ngoài tới Fanpage, chưa có ảnh sơ đồ mặt bằng độ phân giải cao lưu trực tiếp trên site.
3. **Banner Ưu đãi "Mua 5 tặng 1":** Chưa có ấn phẩm banner riêng cho chương trình ưu đãi đến `30/12/2026` (hiện mượn poster giá vé `129K / 59K`).
4. **Danh bạ 30 Gian hàng & Đối tác (`/gian-hang`, `/admin/exhibitors`, `/admin/partners`):** Chưa có bộ logo và ảnh sản phẩm thực tế của các đơn vị tham gia gian hàng.
5. **Ảnh file cũ chưa sử dụng (có thể dọn sau khi đối chiếu):** `logo-dark.png`, `logo-light.png`, `mascot-loc-loc.png`, `og-cover.jpg`, `activity-01-banh-loc.jpg`, `gallery-02-banh-loc.jpg`, `banh-loc-ban-do-viet-nam.webp`.

---

## PHẦN 2 — DANH SÁCH CÁC HẠNG MỤC ẢNH CẦN THIẾT KẾ HOẶC CUNG CẤP BỔ SUNG

> **Bảng màu & phong cách đồng nhất (nếu thiết kế đồ họa/concept):**  
> Primary Forest Green `#004D25`, Dark Green `#00351C`, Fresh Green `#327D0B`, Gold `#F4C52C`, Cream `#FFF8E5`, giữ 3 logo chính thức (`GENKAN VEGAN`, `Hoa xanh & Chim hòa bình`, `Thiện Nguyện VEGAN GROUP`).

### Nhóm A — Ảnh cần thiết kế đồ họa / bổ sung gấp (Ưu tiên cao)

| Mã | Tên file đề xuất | Kích thước & Tỷ lệ | Vị trí hiển thị trên web | Yêu cầu nội dung thiết kế / cung cấp |
| :---: | :--- | :--- | :--- | :--- |
| **IMG-01** | `promo-mua-5-tang-1.webp` (hoặc `.jpg`/`.png`) | **`1200 × 900 px`** (tỷ lệ `4:3`) hoặc **`1080 × 1080 px`** (`1:1`) | Section **Ưu đãi Mua 5 tặng 1** (`/#uu-dai`, `/dat-ve#uu-dai`) & Bài tin ưu đãi (`/tin-tuc/uu-dai-mua-5-tang-1-den-30-12-2026`) | Poster/banner riêng cho chương trình **"ƯU ĐÃI ĐẶC BIỆT: MUA 5 TẶNG 1 — Đến hết 30/12/2026"**, có món Buffet chay, linh vật Lộc Lọc, Hotline `0989 631 186 – 0773 665 656`, giữ 3 logo chính thức trên đỉnh. Không tự thêm điều kiện chưa chốt. |
| **IMG-02** | `so-do-hoi-cho-chinh-thuc.webp` | **`1920 × 1080 px`** trở lên (ngang sắc nét, không nén vỡ chữ) | Trang **Sơ đồ hội chợ** (`/so-do-hoi-cho`), Tin tức #5 (`/tin-tuc/cong-bo-so-do-mat-bang-hoi-cho`) | File ảnh gốc độ phân giải cao của **Sơ đồ mặt bằng Hội chợ tại Bảo tàng Quảng Trị** (bản bạn đã đăng trên Fanpage bài `fbid=1732251232248505`) để đọc rõ chữ từng khu vực `3m×3m`, `8m×5m`, `10m×10m`, `25m×7m`. |
| **IMG-03** | `press-le-ra-mat-18-12.jpg` | **`1200 × 800 px`** (tỷ lệ `3:2` hoặc `16:10`) | Section **Báo chí & Truyền thông** (`/#bao-chi`), Tin tức #1 (*Chính thức ra mắt*) | Ảnh chụp thực tế do Ban Tổ chức tự chụp tại **Lễ Ra Mắt 18/12/2026 tại Bảo tàng Quảng Trị** (tránh dùng ảnh bản quyền của báo ngoài nếu chưa xin phép). |

### Nhóm B — Ảnh minh họa tách riêng cho từng hoạt động (Hết trùng lặp)

| Mã | Tên file đề xuất | Kích thước & Tỷ lệ | Vị trí hiển thị (thay thế ảnh đang bị trùng) | Mô tả chủ thể cần có trong ảnh |
| :---: | :--- | :--- | :--- | :--- |
| **IMG-04** | `activity-banh-mi-yeu-thuong.webp` | **`1200 × 750 px`** (`16:10`) | Hoạt động 03 (*Lan tỏa yêu thương*), Hồ sơ `/hoat-dong/banh-mi-yeu-thuong`, Lịch trình 01/01 (*Hoạt động thiện nguyện*), Tin tức #9 | Hình ảnh ổ **bánh mì chay / phần quà thiện nguyện** ấm áp, nụ cười trao gửi yêu thương gắn với tinh thần của **Thiện Nguyện Vegan Group** (tách khỏi `gallery-06-checkin.jpg`). |
| **IMG-05** | `activity-ve-tranh-hoa-binh.webp` | **`1200 × 750 px`** (`16:10`) | Hồ sơ `/hoat-dong/ve-tranh-vi-hoa-binh`, Lịch trình ngày 01/01 (*Vẽ tranh vì hòa bình*), Tin tức #10 | Hình ảnh **thiếu nhi / cộng đồng cùng vẽ tranh chủ đề thiên nhiên xanh & chim bồ câu hòa bình** ngoài trời (tách khỏi `gallery-06-checkin.jpg`). |
| **IMG-06** | `activity-gian-bep-xanh.webp` | **`1200 × 750 px`** (`16:10`) | Hoạt động 04 (*Kết nối cộng đồng*), Hồ sơ `/hoat-dong/gian-bep-xanh`, Lịch trình 01/01 (*Kết nối cộng đồng*) | Hình ảnh **Workshop hướng dẫn chế biến món chay** (bàn bếp gỗ, rau củ tươi, đầu bếp/người tham gia trải nghiệm nấu ăn — tách khỏi ảnh Buffet `gallery-03-buffet.jpg`). |
| **IMG-07** | `activity-danh-thuc-sinh-khi.webp` | **`1200 × 750 px`** (`16:10`) | Hồ sơ `/hoat-dong/danh-thuc-sinh-khi`, Lịch trình 02/01 (*Workshop Đánh thức sinh khí*), Tin tức #6 | Hình ảnh **tọa đàm dinh dưỡng thuần thực vật & vận động ngoài trời** (tách khỏi `activity-03-yoga.jpg` dành riêng cho *Yoga cộng đồng*). |
| **IMG-08** | `activity-van-nghe-khai-mac.webp` | **`1200 × 750 px`** (`16:10`) | Lịch trình Khai Mạc (`18:00` – Nghệ thuật chào mừng), Tin tức #8 (*Sắc màu văn hóa Việt*) | Sân khấu văn hóa nghệ thuật truyền thống buổi tối ngoài trời (đèn vàng ấm, không gian lễ hội Việt Nam — tách khỏi ảnh Áo dài `activity-02-ao-dai.jpg`). |
| **IMG-09** | `activity-be-mac-tong-ket.webp` | **`1200 × 750 px`** (`16:10`) | Lịch trình ngày 02/01 (*Bế mạc hội chợ*) & Tin tức #2 (*Tổng quan 6 nhóm hoạt động*) | Toàn cảnh lễ hội thắp đèn ấm áp buổi tối trước cổng Bảo tàng Quảng Trị (thay vì dùng lại `hero-banner.jpg`). |
| **IMG-10** | `prepared-cong-tac-chuan-bi.webp` | **`1200 × 750 px`** (`16:10`) | Tin tức #7 (*Công tác chuẩn bị*) & mục *Công tác chuẩn bị* trong `/gallery` | Ảnh thực tế đội ngũ BTC dựng khung gian hàng `3m × 3m`, trang trí cổng chào tại **Bảo tàng Quảng Trị**. |

### Nhóm C — Ảnh thực tế & Thương hiệu đối tác (Cập nhật dần theo tiến độ thực tế)

| Mã | Thư mục / Hệ thống tải lên | Kích thước & Tỷ lệ | Nơi hiển thị trên web | Ghi chú |
| :---: | :--- | :--- | :--- | :--- |
| **IMG-11** | `public/images/exhibitors/` hoặc upload qua `/admin/exhibitors` | **Logo:** `512 × 512 px` (`1:1`, nền trong suốt PNG/WebP)<br>**Ảnh món/sản phẩm:** `1000 × 750 px` (`4:3`) | Trang `/gian-hang`, Popup/Drawer chi tiết từng ô trên `/so-do-hoi-cho` | Bộ ảnh cho tối đa 30 gian hàng ẩm thực chay, OCOP, đặc sản và sản phẩm xanh. |
| **IMG-12** | Upload qua `/admin/media` hoặc gửi bổ sung | **`1600 × 1066 px`** hoặc **`1200 × 900 px`** | Thư viện hình ảnh (`/gallery`) | Từ 6–12 ảnh chụp thực tế lễ ra mắt, không gian chuẩn bị, món ăn mẫu và Lễ Khai Mạc (`18h45` *Nghi thức Thắp sáng thịnh vượng*). |

---

## PHẦN 3 — QUY CHUẨN KỸ THUẬT KHI BÀN GIAO ẢNH CHO DEV

1. **Định dạng ưu tiên:** `.png` (với logo, sticker, khung trong suốt), `.jpg` hoặc `.webp` chất lượng cao (với banner, ảnh sự kiện, ảnh món ăn).
2. **Độ phân giải tối thiểu:** Chiều ngang tối thiểu `1200 px` cho ảnh card/section, `1920 px` cho banner/sơ đồ; **không gửi ảnh chụp màn hình Messenger/Zalo bị nén mờ hoặc dính khung chat**.
3. **An toàn bố cục chữ (Safe Area):** Không đặt chữ sát mép ảnh quá `5%` để khi cắt sang khung `16:10` / `4:3` trên Desktop và Mobile không bị mất chữ hoặc logo.
4. **Đặt tên đúng mã:** Khi bạn thiết kế/chụp xong, chỉ cần gửi kèm mã (`IMG-01`, `IMG-02`, ..., `IMG-10`), tôi sẽ tối ưu sang WebP chuẩn kích thước và cập nhật vào đúng từng vị trí để website không còn bất kỳ ảnh trùng lặp nào.
