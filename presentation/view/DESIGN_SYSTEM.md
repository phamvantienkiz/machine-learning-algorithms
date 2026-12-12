# DESIGN SYSTEM: SOFT CLEAN CARDS & ACADEMIC VISUALIZER (TABNET UIT)

> **Mục tiêu:** Hệ thống thiết kế chuẩn hóa cho toàn bộ giao diện bài giảng học thuật Cao học CS2229 - UIT VNUHCM. Đảm bảo tính thẩm mỹ thanh lịch, thoáng đãng, phân cấp thị giác rõ nét, hỗ trợ 100% hai chế độ **Light Mode (Trắng trang nhã)** và **Dark Mode (Đen công nghệ sâu thẳm)**.

---

## 1. Triết Lý Thiết Kế Cốt Lõi

1. **Card làm trung tâm (Soft Clean Cards):** Bo tròn lớn `28px`, viền 1px mờ, bóng đổ đa tầng dịu mắt (`--shadow-card`).
2. **Một Card = Một Nhân Vật Chính:** Mỗi thẻ tập trung vào một khái niệm, một công thức, hoặc một widget mô phỏng tương tác.
3. **Màu sắc mang tính thông tin (Data-Driven Palette):** Nền đơn sắc (trắng/đen xám), màu sắc rực rỡ chỉ xuất hiện ở dữ liệu biểu đồ, trạng thái nổi bật, và các nút điều khiển chính (`--ink`).
4. **Không gian thoáng đãng (Generous Whitespace):** Không co hẹp nội dung vào khung `800px` gây tràn bảng. Tận dụng 100% không gian ngang còn lại sau thanh Sidebar (`calc(100% - var(--sidebar-width))`).
5. **Đọc sướng mắt cho cả ngày và đêm:** Chuyển đổi mượt mà giữa Light Mode và Dark Mode đạt chuẩn tương phản WCAG AA/AAA.

---

## 2. Hệ Thống Token Màu Sắc (Color Tokens)

### 2.1 Bảng Màu Giao Diện (Neutral Tokens)

| Token | Light Mode (`[data-theme="light"]`) | Dark Mode (`[data-theme="dark"]`) | Vai Trò & Vị Trí Áp Dụng |
|:---|:---|:---|:---|
| `--bg-page` | `#F5F5F7` | `#0B0F17` | Nền canvas toàn bộ trang |
| `--bg-card` | `#FFFFFF` | `#131B29` | Nền thẻ Card chính |
| `--bg-subtle` | `#F4F4F6` | `#1A2436` | Nền vùng con trong card, control, code block |
| `--bg-subtle-hover` | `#ECECEF` | `#233148` | Hover trên các vùng phụ và nút bấm |
| `--bg-sidebar` | `#FAFAFB` | `#0E1420` | Nền thanh điều hướng bám dính bên trái |
| `--border-hairline` | `#EFEFF2` | `#1E2B3E` | Đường kẻ siêu mờ, divider, vách ngăn bảng |
| `--border-card` | `#E9E9EE` | `#24334A` | Viền thẻ 1px chống tiệp màu |
| `--text-primary` | `#0B0B0F` | `#F1F5F9` | Tiêu đề H1-H4, số liệu chính, công thức |
| `--text-secondary` | `#6B6B76` | `#94A3B8` | Nội dung đoạn văn, phụ đề, nhãn |
| `--text-tertiary` | `#9A9AA5` | `#64748B` | Timestamp, chú thích mờ, mốc trục biểu đồ |
| `--ink` | `#111114` | `#38BDF8` | Nút hành động chính (Play, Primary Button) |

### 2.2 Bảng Màu Dữ Liệu & Điểm Nhấn (Data Palette)

| Token | Giá Trị Hex | Ý Nghĩa Trong Bài Học TabNet |
|:---|:---|:---|
| `--data-1` (Blue) | `#1F5FFF` | Feature Transformer, Luồng đặc trưng chính |
| `--data-2` (Purple) | `#B13BF0` | Attentive Transformer, Mặt nạ chú ý $M[i]$ |
| `--data-3` (Orange) | `#FF8A1F` | Prior Scale $P[i]$, Hệ số phạt độ thưa $\lambda_{sparse}$ |
| `--data-4` (Green) | `#1FA63A` | Khối Split, Vector quyết định $d[i]$, Kết quả đúng |
| `--data-alert` (Red) | `#E5483D` | Lỗi tái tạo (Reconstruction Error), Cột bị che $S$ |

### 2.3 Semantic Callout Tokens

| Loại Hộp Thoại | Màu Viền | Màu Nền (Light) | Màu Nền (Dark) | Biểu Tượng |
|:---|:---|:---|:---|:---|
| `.callout.def` | `#2563EB` | `#EFF6FF` | `rgba(37, 99, 235, 0.12)` | 📚 Định nghĩa học thuật chuẩn |
| `.callout.intuition` | `#059669` | `#ECFDF5` | `rgba(5, 150, 105, 0.12)` | 🌱 Góc dành cho người học chậm |
| `.callout.tip` | `#7C3AED` | `#F5F3FF` | `rgba(124, 58, 237, 0.12)` | 💡 Bản chất & Mẹo suy luận |
| `.callout.warn` | `#DC2626` | `#FEF2F2` | `rgba(220, 38, 38, 0.12)` | ⚠️ Cảnh báo bẫy tư duy / Cổ chai |
| `.callout.theorem` | `#4338CA` | `#EEF2FF` | `rgba(67, 56, 202, 0.12)` | 📜 Định lý & Chứng minh toán học |

---

## 3. Hệ Thống Bo Góc & Đổ Bóng (Radii & Shadows)

- `--radius-xs: 4px`: Đoạn cột biểu đồ nhỏ.
- `--radius-sm: 8px`: Chip nhãn, badge, tooltip.
- `--radius-md: 12px`: Vùng nhập liệu, code block, nút bấm phụ.
- `--radius-lg: 16px`: Segmented control, toolbar container.
- `--radius-xl: 28px`: **Bo góc Card chuẩn mực (Tuyệt đối không đổi)**.
- `--radius-full: 999px`: Nút tròn, avatar, pill toggle.

**Đổ bóng (Shadows):**
```css
/* Light Mode */
--shadow-card: 0 1px 2px rgba(16, 16, 24, 0.04), 0 8px 24px rgba(16, 16, 24, 0.06);
--shadow-control: 0 1px 2px rgba(16, 16, 24, 0.08), 0 0 0 1px rgba(16, 16, 24, 0.04);
--shadow-primary: 0 6px 16px rgba(16, 16, 24, 0.22);

/* Dark Mode */
--shadow-card: 0 2px 8px rgba(0, 0, 0, 0.35), 0 12px 32px rgba(0, 0, 0, 0.5);
--shadow-control: 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.06);
--shadow-primary: 0 6px 20px rgba(56, 189, 248, 0.35);
```

---

## 4. Typography Scale & Font Chữ

- **Font chữ chính:** `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
- **Font số & Mã nguồn:** `'JetBrains Mono', 'Fira Code', Consolas, monospace` (kích hoạt `tabular-nums` cho số học).
- **Phân cấp:**
  - `Display (Số hero lớn)`: `48px - 64px`, Weight `500 - 700`, line-height `1.0`.
  - `Title Large (H1)`: `28px - 34px`, Weight `700`, line-height `1.2`.
  - `Title Medium (H2)`: `22px - 24px`, Weight `700`, line-height `1.3`.
  - `Title Small (H3)`: `17px - 19px`, Weight `600`, line-height `1.4`.
  - `Body Text`: `15px - 16px`, Weight `400`, line-height `1.75 - 1.85` (rất thoáng cho mắt).
  - `Caption / Unit`: `12px - 13px`, Weight `400`, màu `secondary` căn theo baseline.

---

## 5. Quy Chuẩn Thành Phần (Component Guidelines)

1. **Card Container (`.card` / `.interactive-card`):**
   - Không lồng card trong card.
   - Luôn có tiêu đề rõ ràng, mô tả mục đích và hero visualization.
2. **Interactive Simulator (`.sim-view`):**
   - Các nút chọn bước (`.step-btn`) dạng pill, đổi màu khi active.
   - Vùng hiển thị kết quả trực quan dạng động, cập nhật công thức KaTeX tức thì.
3. **Canvas 3D (`#threejs-canvas-container`):**
   - Nền tối tinh tế (`#0b0f17` hoặc `#0f172a`), hỗ trợ xoay, zoom, pan mượt mà với `OrbitControls`.
   - Có HUD toolbar nổi ở góc cho phép Reset Camera hoặc Bật/Tắt Xoay tự động.
