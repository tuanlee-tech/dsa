# Day 22: Load Balancing + Failover

> 💡 **Pattern tuần này**: *"Production = khi mọi thứ có thể fail. Resilience là thiết kế cho failure, không phải chống failure."*

## 🎬 Tình Huống ConnectMe

> *"Nửa đêm, Data Center bị chập điện. Server A (đang xử lý 50% traffic) chết đứng. Toàn bộ người dùng đang kết nối với Server A bị rớt mạng và báo lỗi 502 Bad Gateway. Mất 15 phút CTO mới bật laptop để redirect traffic bằng tay sang Server B và C. Chúng ta cần một hệ thống tự động cân bằng tải và tự động phát hiện lỗi!"*

**Tuần này:** Resilience | **Ngày:** 22/30 | **Độ khó:** Easy | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: Các Thuật Toán Load Balancing (Cân bằng tải)

**Load Balancer (Bộ cân bằng tải - LB)** là một chiếc cổng (Gateway) đứng trước dàn Servers. Thay vì User kết nối thẳng tới Server A, họ kết nối tới LB. LB sẽ dùng **Thuật toán (DSA)** để quyết định xem Request này sẽ đẩy cho máy nào.

### 1.1. Round Robin (Vòng tròn)
- Trả request luân phiên: Request 1 → Server A, Request 2 → Server B, Request 3 → Server C, Request 4 → Server A.
- **Ưu:** Đơn giản O(1).
- **Nhược:** Các server cấu hình khác nhau sẽ bị đuối (Ví dụ: A mạnh, C yếu, chia đều thì C sẽ chết).

### 1.2. Weighted Round Robin
- Gán trọng số. A = 3, B = 1, C = 1. Cứ 5 request thì A nhận 3, B nhận 1, C nhận 1.
- **Ưu:** Giải quyết được việc Server yếu/mạnh.

### 1.3. Least Connections
- Đẩy Request vào Server đang có *ít kết nối mở nhất (ít bận nhất)*. LB phải duy trì một Hash Map / Priority Queue để track số lượng kết nối của mỗi máy.
- **Ưu:** Rất tốt cho hệ thống Chat / WebSockets (kết nối sống dai).

### 1.4. IP Hash
- Lấy IP của User băm ra: `hash(IP) % Số_Server`.
- **Ưu:** Cùng 1 IP sẽ LUÔN vào cùng 1 Server (Session Persistence / Sticky Sessions). 

---

## 🏗️ Phần 2: System Design — Failover & Health Check

LB không chỉ biết chia bài, nó còn làm "Bác sĩ" (Health Check).

### 2.1. Active / Passive Failover

- Cứ mỗi 3 giây, LB gửi một request `GET /health` tới tất cả các Server (Heartbeat).
- Nếu Server A không trả về `200 OK` trong 3 lần liên tiếp, LB kết luận Server A đã "chết".
- LB tự động gạch tên A ra khỏi Pool. Mọi Request từ giờ chỉ được chia cho B và C (Failover).
- Khi A sống lại và trả `200 OK`, LB tự động đưa A vào Pool (Auto-recovery).

### 2.2. NGINX Configuration (Thực tế)

Trong thực tế, bạn sẽ config file Nginx / HAProxy như sau, chả cần tự code:

```nginx
upstream connectme_backend {
    # Round Robin mặc định, A yếu hơn nên weight=1
    server backend_a.local weight=1 max_fails=3 fail_timeout=30s;
    server backend_b.local weight=3 max_fails=3 fail_timeout=30s;
    server backend_c.local backup; # Chế độ Passive: Chỉ chạy khi A, B đều chết
}

server {
    location / {
        proxy_pass http://connectme_backend;
    }
}
```

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập Code: Cài đặt Round Robin Load Balancer bằng Array
Hãy tạo một class `RoundRobinLB` có hàm `getServer()`. Gọi hàm đó 5 lần sẽ trả về `A, B, C, A, B`.
*(Hint: Dùng một biến `index` và phép toán chia lấy dư `%`).*
:::

::: warning 🎯 Bài tập Design: Sticky Sessions
Nếu hệ thống ConnectMe lưu trạng thái đăng nhập (Session) trực tiếp trong RAM của Server NodeJS (không dùng Redis). Tại sao Round Robin sẽ làm User bị logout liên tục? Phải cấu hình Load Balancer thuật toán gì để fix?
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Phân biệt được Round Robin, Least Connection và IP Hash.
- [ ] Giải thích được tại sao Health Check (Heartbeat) lại quan trọng cho Failover.
- [ ] Hiểu khái niệm Active-Active (Các máy chạy song song) và Active-Passive (Máy phụ chỉ chạy khi máy chính chết).

**Ngày tiếp theo:** [Day 23: Leader Election + Replication →](/dsa/tuan-4/day-23)
