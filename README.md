# 🚀 DSA Mastery & System Design

Chào mừng bạn đến với mã nguồn của dự án **DSA Mastery & System Design** 

Khóa học này không dạy Cấu trúc dữ liệu và Thuật toán (DSA) qua những ví dụ khô khan trên bảng đen. Thay vào đó, bạn sẽ nhập vai vào một Kỹ sư phần mềm để giải cứu hệ thống mạng xã hội **ConnectMe Startup** đang bên bờ vực sụp đổ vì lượng người dùng tăng đột biến.

---

## 📚 Cấu Trúc Nội Dung (Curriculum)

Dự án bao gồm hàng chục bài học Markdown chất lượng cao, được chia thành các phân khu chính:

1. **Lộ Trình 30 Ngày (The ConnectMe Startup):**
   - **Tuần 1 (Foundation):** Xây móng vững chắc với Hash Map, Array, Tree, Trie, Stack, Queue.
   - **Tuần 2 (Scale):** Mở rộng hệ thống với Binary Search, Heap, Graph, Pub/Sub.
   - **Tuần 3 (Intelligence):** Tăng độ thông minh với KMP, Caching (LRU/LFU), Rate Limiter, Consistent Hashing.
   - **Tuần 4 (Resilience):** Hệ thống bất tử với Load Balancing, Leader Election, Dijkstra, MapReduce.

2. **Từ Điển DSA (Deep Dive):**
   - Giải thích cặn kẽ từng Cấu trúc dữ liệu và Thuật toán.
   - Phân tích Big O Analysis (Không gian & Thời gian).
   - Code mẫu đa ngôn ngữ: `JavaScript` (Mặc định) và `Python`.

3. **Kiến Trúc Tổng Hợp (System Design):**
   - Cách ứng dụng DSA vào thực tế ở 4 tầng: Client Layer, API Gateway, Microservices, và Data Layer.
   - Các thuật toán ngầm trong Database (B+Tree, LSM-Tree), DevOps (DAG, K8s).

4. **Kinh Nghiệm Phỏng Vấn (Interview Prep):**
   - Lộ trình 14 tuần cày LeetCode theo Pattern.
   - Cẩm nang nhận diện 15 mẫu (Pattern) bài tập.
   - Phương pháp giao tiếp 5 bước (REACT) khi Whiteboarding.

---

## 🛠️ Yêu Cầu Hệ Thống

Để chạy dự án này trên máy tính của bạn (Localhost), bạn cần cài đặt:
- **Node.js** (Phiên bản 18.0 trở lên)
- **NPM** (Có sẵn khi cài Node.js)

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy

**1. Clone dự án và cài đặt thư viện:**
```bash
# Clone repository
git clone <your-repo-url>
cd dsa

# Cài đặt các gói phụ thuộc (VitePress)
npm install
```

**2. Khởi chạy Server Phát Triển (Development):**
Lệnh này sẽ bật một Local Server với tính năng Hot-Reload (Tự động cập nhật giao diện khi bạn lưu file Markdown).
```bash
npm run docs:dev
```
👉 Mở trình duyệt và truy cập: `http://localhost:5173`

**3. Biên dịch để Triển khai (Production Build):**
Khi bạn muốn đưa trang web lên Internet (Ví dụ: Vercel, Netlify, GitHub Pages), hãy chạy lệnh Build để tạo ra các file HTML/CSS tĩnh tối ưu nhất.
```bash
npm run docs:build
```
Dữ liệu tĩnh sẽ được xuất ra tại thư mục: `docs/.vitepress/dist/`.

---

## 📂 Cấu Trúc Thư Mục Mở Rộng

```text
dsa/
├── docs/
│   ├── .vitepress/           # Cấu hình cốt lõi của VitePress (Menu, Sidebar, Theme)
│   │   ├── config.mjs        # File cấu hình chính
│   │   └── dist/             # Nơi chứa code tĩnh sau khi build
│   ├── dsa/                  # Toàn bộ nội dung Khóa học (Markdown)
│   │   ├── bo-sung/          # Lộ trình Leetcode & Tips phỏng vấn
│   │   ├── cau-truc-du-lieu/ # Lý thuyết Cấu trúc dữ liệu
│   │   ├── kien-truc/        # System Design (Tầng kiến trúc)
│   │   ├── nen-tang/         # Thiết kế nền tảng (API, Data flow)
│   │   ├── theo-thanh-phan/  # Ứng dụng DSA vào Web App
│   │   ├── thuat-toan/       # Lý thuyết Thuật toán
│   │   ├── tuan-1/ -> tuan-4/# Lộ trình cốt truyện ConnectMe 30 ngày
│   │   └── index.md          # Trang chủ giới thiệu khóa học
│   ├── public/               # Tài nguyên tĩnh (Favicon, OG Image, Hình ảnh)
│   └── index.md              # Landing Page của Website
├── generate.js               # Script hỗ trợ sinh file Markdown tự động
├── generate-extras.js        # Script batch tạo file
├── package.json              # Khai báo NPM Scripts & Dependencies
└── README.md                 # Chính là file bạn đang đọc
```

---

## 🤝 Đóng góp (Contributing)

Nếu bạn phát hiện lỗi chính tả, hoặc có giải pháp Code (Code Implementation) tối ưu hơn bằng các ngôn ngữ khác (như C++, Java, Go), vui lòng tạo một **Pull Request (PR)**. Mọi đóng góp đều được trân trọng để giúp cộng đồng Kỹ sư phần mềm phát triển vững mạnh hơn!

---