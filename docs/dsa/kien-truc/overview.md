# ConnectMe Architecture Overview (Kiến Trúc Tổng Thể)

> 💡 **Khái niệm**: "Kiến trúc hệ thống (System Architecture) không phải là vẽ ra những sơ đồ hoa mỹ. Đó là nghệ thuật của việc chấp nhận Đánh đổi (Trade-offs) - Dùng cái này thì phải hy sinh cái kia, để tạo ra một hệ thống đáp ứng đúng nhu cầu kinh doanh của ConnectMe".

## 1. Hành trình tiến hóa của ConnectMe

Bất kỳ hệ thống khổng lồ nào (như Facebook, X/Twitter, hay ConnectMe) đều không bắt đầu bằng một cấu trúc phức tạp. Chúng tiến hóa dựa trên lượng người dùng.

### Giai đoạn 1: MVP (Minimum Viable Product)
Lúc này ConnectMe chỉ có 1,000 user.
- **Kiến trúc Monolithic (Đơn khối):** Toàn bộ Frontend, Backend, Database nằm trên ĐÚNG 1 máy chủ (Ví dụ: VPS 15 đô/tháng trên DigitalOcean).
- Chạy siêu nhanh, dễ code, dễ deploy. Nếu chết là chết cả chùm.

### Giai đoạn 2: Vertical Scaling (Tăng sức mạnh phần cứng)
ConnectMe lên 10,000 user. Máy chủ cũ hết RAM.
- **Giải pháp:** Mua máy chủ đắt hơn (Từ 4GB RAM lên 32GB RAM). Tách Database ra một máy chủ xịn xò riêng.
- Nhược điểm: Giá tiền tăng theo cấp số nhân, và phần cứng nào rồi cũng có giới hạn (Không có máy chủ nào 10,000 GB RAM).

### Giai đoạn 3: Horizontal Scaling (Mở rộng theo chiều ngang) - HIỆN TẠI
ConnectMe đạt 1,000,000 user. Ta phải chia nhỏ hệ thống thành hàng chục máy chủ rẻ tiền chạy song song.

---

## 2. Sơ đồ Kiến trúc Tổng thể ConnectMe (Hiện tại)

Dưới đây là bức tranh toàn cảnh khi một người dùng mở App ConnectMe và tải bảng tin (News Feed).

```mermaid
graph TD
    Client[📱 Web / Mobile App] -->|HTTPS Request| LB[⚖️ Load Balancer / API Gateway]
    
    LB -->|Routing| SvcFeed[🧩 Feed Service]
    LB -->|Routing| SvcUser[🧩 User Service]
    LB -->|Routing| SvcChat[🧩 Chat (WebSocket)]
    
    subgraph Microservices Layer
        SvcFeed
        SvcUser
        SvcChat
    end
    
    SvcFeed -->|Lấy dữ liệu nhanh| Redis[(⚡ Redis Cache)]
    SvcFeed -.->|Đọc dữ liệu gốc| DB_Feed[(🗄️ Feed Database)]
    
    SvcUser -.-> DB_User[(🗄️ User Database)]
    
    SvcChat -->|Phân phối tin nhắn| Kafka[[🚏 Message Queue - Kafka]]
    Kafka -->|Lưu trữ| DB_Chat[(🗄️ Chat Database)]
    
    subgraph Storage Layer
        Redis
        DB_Feed
        DB_User
        DB_Chat
        Kafka
    end
```

---

## 3. Phân rã 4 Tầng (Layers) Kiến Trúc

Trong các bài học tiếp theo, chúng ta sẽ đi sâu vào từng tầng một, bóc tách các quyết định System Design và Cấu trúc dữ liệu ẩn chứa trong đó.

1. **[Client Layer (Tầng Giao Diện):](/dsa/kien-truc/client)** 
   Nơi người dùng tương tác. Tại sao Web lại dùng React (Virtual DOM)? Làm sao xử lý State Management? Caching dữ liệu tĩnh (CDN) hoạt động như thế nào?

2. **[API Gateway & Load Balancer (Tầng Điều Phối):](/dsa/kien-truc/api-gateway)** 
   Cánh cổng nhà. Hứng chịu 100,000 Request/giây. Nó dùng thuật toán gì để chia tải cho các máy chủ con (Round Robin, Consistent Hashing)? Nó làm Rate Limiting chặn Hacker ra sao?

3. **[Microservices Layer (Tầng Nghiệp Vụ):](/dsa/kien-truc/microservices)**
   Thay vì cục Code bự, ta chia thành: Service Bài viết, Service Chat, Service Auth. Chúng nói chuyện với nhau qua HTTP/gRPC. Nếu Service Chat chết, Service Bài viết vẫn sống!

4. **[Data Layer (Tầng Dữ Liệu):](/dsa/kien-truc/data-layer)**
   Tầng nhức đầu nhất. Khi dữ liệu quá bự, 1 cục MySQL không chứa nổi. Ta phải chia cắt (Sharding). Khi nào dùng SQL (Có cấu trúc), khi nào dùng NoSQL (Linh hoạt), và tại sao Redis (Cache RAM) lại bắt buộc phải có?

> 🚀 **Sẵn sàng chưa?** Hãy bấm vào [Client Layer](/dsa/kien-truc/client) để khám phá lớp vỏ ngoài cùng của hệ thống ConnectMe!
