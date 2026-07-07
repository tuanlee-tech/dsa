# Day 24: Sliding Window Protocol + Resumable Upload

> 💡 **Pattern tuần này**: *"Production = khi mọi thứ có thể fail. Resilience là thiết kế cho failure, không phải chống failure."*

## 🎬 Tình Huống ConnectMe

> *"Tính năng post Video ra mắt! User tải lên 1 Video MP4 nặng 200MB. Họ dùng mạng 4G khi đi tàu, mạng rất chập chờn. Cứ tải được 190MB thì đứt mạng. Hệ thống hiện tại ép tải lại từ đầu (0MB). User phát điên và xóa app. Cần phải thiết kế tính năng 'Tải tiếp tục (Resumable Upload)' ngay lập tức!"*

**Tuần này:** Resilience | **Ngày:** 24/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Kỹ thuật chia nhỏ & Sliding Window Protocol

### 1.1. Ý tưởng cốt lõi (Chunking)

Thay vì gửi nguyên 1 cục 200MB, chúng ta chia Video thành 100 mảnh (Chunks), mỗi mảnh 2MB. 
- Mảnh nào tải xong, Server sẽ đánh dấu là xong (ACK - Acknowledged).
- Nếu rớt mạng ở mảnh 95, khi có mạng lại, Client chỉ cần tải mảnh 96, 97, 98... Không bao giờ bắt đầu lại từ 0.

### 1.2. Sliding Window Protocol (TCP Layer)

Bên dưới tầng mạng TCP/IP, cách Internet hoạt động không phải là gửi 1 mảnh -> đợi trả lời -> gửi mảnh 2. Như thế quá chậm!
Thuật toán **Sliding Window Protocol**:
1. Client gửi một lúc 5 mảnh liên tiếp (Window Size = 5). [Mảnh 1, 2, 3, 4, 5].
2. Server nhận được mảnh 1 & 2, gửi thông báo OK (ACK 1, ACK 2).
3. Client trượt cửa sổ lên, tiếp tục gửi mảnh 6, 7. 
4. Nếu mảnh 3 bị rớt (Timeout), Client sẽ gửi LẠI mảnh 3. 

Đây chính là tính năng Resilience (Chịu lỗi) được nhúng sâu vào lõi của Internet!

---

## 🏗️ Phần 2: System Design — Resumable Upload API

Để mang kỹ thuật Chunking lên tầng Application (HTTP / Web), hệ thống AWS S3 có khái niệm **Multipart Upload**. 

### 2.1. Quy trình 3 bước (API Workflow)

1. **Khởi tạo (Initiate):**
   - Client gọi `POST /upload/init`. Truyền thông tin: File "video.mp4", Size "200MB", chia làm 100 parts.
   - Server sinh ra một `upload_id` duy nhất và lưu trạng thái vào DB. Trả về `upload_id`.
2. **Tải từng mảnh (Upload Parts):**
   - Client gọi `PUT /upload/part?upload_id=xxx&part_number=1`. Body chứa 2MB data của part 1. 
   - Server ghi file part 1 vào ổ cứng. Trả về `ETag` (Mã Hash của part đó).
   - *Client có thể gửi 5 part cùng lúc (Concurrency).*
3. **Hoàn thành (Complete):**
   - Client gọi `POST /upload/complete?upload_id=xxx`.
   - Cung cấp danh sách các Part và ETag đã tải thành công.
   - Server ghép 100 mảnh (parts) lại thành 1 file MP4 duy nhất. Xóa các mảnh rác. Hoàn tất!

### 2.2. Xử lý lỗi (Failover)
- Nếu đứt mạng, khi User mở app lại, App gọi `GET /upload/status?upload_id=xxx`. Server báo: "Đã nhận được part 1, 2, 3, 4".
- Client sẽ resume bằng cách bắt đầu gửi từ part 5.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Câu hỏi Thiết kế: Xử lý rác (Garbage Collection)
Một user nhấn Upload (Bước 1), gửi được 5 Parts (Bước 2) rồi... vứt điện thoại xuống sông, không bao giờ gửi Bước 3 (Complete).
Dung lượng ổ cứng của bạn chứa đầy các file tạm (parts). Bạn thiết kế cơ chế dọn rác như thế nào?
:::

::: warning 🎯 Bài tập: Cài đặt logic Resume ở Front-end (Pseudo-code)
Nếu bạn dùng Javascript (`File` API và `Blob.slice()`), hãy viết mã giả (pseudo-code) vòng lặp `for` để cắt file 20MB thành 10 file nhỏ 2MB và `fetch` API.
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu nguyên lý cắt file (Chunking) để tránh tải lại từ đầu
- [ ] Nắm được 3 bước của giao thức Multipart Upload (S3)
- [ ] Giải thích được tại sao Sliding Window (gửi nhiều mảnh cùng lúc) lại làm tăng tốc độ upload so với Stop-and-Wait (Gửi 1 đợi 1).

**Ngày tiếp theo:** [Day 25: Dijkstra + A* + Shortest Path →](/dsa/tuan-4/day-25)
