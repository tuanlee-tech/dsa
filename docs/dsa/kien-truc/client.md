# Client Layer Architecture (Tầng Giao Diện)

> 💡 **Khái niệm**: Client Layer là nơi người dùng trực tiếp tương tác với hệ thống (Web App, Mobile App iOS/Android). Nhiệm vụ của tầng này không chỉ là hiển thị UI cho đẹp, mà phải đảm bảo trải nghiệm **mượt mà (60 FPS), offline-first**, và **tiết kiệm băng thông mạng**.

## 1. Vai trò của Client Layer trong ConnectMe

ConnectMe có 2 nền tảng chính:
- **Web App:** Được xây dựng bằng **React (Next.js)**. Sử dụng SSR (Server-Side Rendering) để tối ưu SEO cho trang cá nhân người dùng, và SPA (Single Page App) cho giao diện lướt Feed.
- **Mobile App:** Được xây dựng bằng **React Native** (hoặc Swift/Kotlin). Yêu cầu truy cập Native APIs (Camera, GPS, Push Notifications).

---

## 2. Kiến trúc Data Fetching & Caching (Quan trọng nhất)

Client không được phép gọi API một cách vô tội vạ. Nếu 10 Component trên màn hình cùng gọi API `/api/user/profile`, máy chủ sẽ quá tải.

### State Management & Server State
ConnectMe sử dụng **React Query / SWR** để quản lý "Server State" thay vì Redux.
- **Deduping (Gộp Request):** Nếu 10 Component gọi API cùng lúc, React Query dùng *Hash Map* gộp 10 yêu cầu lại thành 1 Request HTTP duy nhất gửi lên Server.
- **Stale-while-revalidate:** Hiển thị dữ liệu cũ trong Cache (RAM) ngay lập tức O(1), đồng thời ngầm gọi API phía sau để cập nhật dữ liệu mới.
- **Optimistic UI Update:** Khi User nhấn Like bài viết, giao diện **đổi màu nút Like ngay lập tức** (chưa cần đợi Server trả về 200 OK). Nếu Server báo lỗi, UI sẽ Tự động Lùi lại (Undo - Dùng Stack). Điều này đánh lừa cảm giác người dùng rằng hệ thống siêu nhanh!

### Tối ưu Media (Hình ảnh / Video)
- Client KHÔNG bao giờ tải hình ảnh kích thước gốc. Nó gọi URL qua một CDN (Content Delivery Network) có khả năng resize ảnh: `https://cdn.connectme.com/img_123.jpg?w=300&q=80`.
- Dùng cấu trúc **Lazy Loading** (Sử dụng Intersection Observer) để chỉ tải những bức ảnh nằm trong màn hình hiển thị.

---

## 3. Kiến trúc Offline-First

Người dùng lướt Feed khi đang đi tàu điện ngầm (mất mạng), họ vẫn phải xem được dữ liệu cũ và đăng bài được.

### Lưu trữ cục bộ (Local Storage)
- **IndexedDB / SQLite:** ConnectMe dùng IndexedDB (Trình duyệt) hoặc SQLite (Mobile) để lưu trữ Cache của News Feed. Cấu trúc này là một **B-Tree** thu nhỏ ngay trên thiết bị người dùng.
- Khi mất mạng, Client đọc Feed từ IndexedDB. 
- Khi người dùng đăng bài lúc mất mạng, bài viết được lưu vào một **Queue (Hàng đợi)** cục bộ. Khi có mạng trở lại, một Background Worker sẽ chạy `dequeue()` để đồng bộ bài viết lên Server.

---

## 4. Giao tiếp thời gian thực (Real-time)

Làm sao Client biết có người vừa bình luận vào bài viết của mình để hiện "Ping" đỏ (Notification) ngay lập tức?

1. **Short Polling (Chậm):** Client gọi API `GET /notifications` mỗi 5 giây. Gây lãng phí băng thông và hao pin điện thoại. KHÔNG DÙNG.
2. **Long Polling:** Client gọi API, Server "ngâm" (hold) kết nối đó cho đến khi có thông báo mới thì mới trả về.
3. **WebSockets (ConnectMe dùng):** Mở một đường ống 2 chiều (TCP). Server đẩy data xuống bất cứ lúc nào.
4. **Server-Sent Events (SSE):** Tương tự WebSockets nhưng chỉ 1 chiều (Server -> Client). Rất tốt cho hệ thống Notification đơn giản vì nó nhẹ hơn WebSocket.

## 5. Tóm tắt thiết kế Client
Một Client App chuẩn Enterprise (như ConnectMe) cần sự kết hợp hoàn hảo giữa Cấu trúc dữ liệu cục bộ (Queue cho Offline Sync, Hash Map cho Caching) và Chiến lược Mạng lưới thông minh. Nhiệm vụ của Client là **chặn đứng những Request ngớ ngẩn** trước khi chúng kịp bay đến Server.
