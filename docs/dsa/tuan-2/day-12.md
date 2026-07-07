# Day 12: Queue + Pub/Sub + Real-time Chat

> 💡 **Pattern tuần này**: *"Scale không phải là chạy nhanh hơn — là chọn đúng cách tổ chức dữ liệu để không phải chạy lại từ đầu."*

## 🎬 Tình Huống ConnectMe

> *"Tính năng nhắn tin (Chat) ra mắt! Ban đầu dùng REST API (Client liên tục ping Server hỏi có tin nhắn mới không - Polling). Kết quả: Database sập vì 90% query trả về rỗng, hao tốn tài nguyên vô ích. Cần chuyển sang Real-time WebSockets và một kiến trúc Pub/Sub để Scale hàng triệu kết nối!"*

**Tuần này:** Scale | **Ngày:** 12/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Review Queue & Mở Rộng Pub/Sub

Chúng ta đã học **Queue (FIFO)** ở Tuần 1. Giờ hãy nâng cấp nó thành **Message Broker**.

### 1.1. Từ Queue đến Pub/Sub (Publish-Subscribe)

**Mô hình Queue truyền thống (Point-to-Point):**
- 1 Message gửi vào Queue, chỉ 1 Worker/Consumer lấy ra xử lý. (Dùng cho gửi Email).

**Mô hình Pub/Sub (Broadcast):**
- **Publisher** gửi 1 message vào một "Topic" (hoặc Channel).
- **Nhiều Subscribers** (người đăng ký theo dõi) cùng nhận được bản copy của message đó.
- *Ví dụ:* Group Chat có 50 người. 1 người nhắn (Publisher), 49 người còn lại (Subscribers) cùng nhận được tin nhắn.

### 1.2. Làm sao Chat hoạt động với WebSockets?

REST API (HTTP) là kết nối 1 chiều (Client hỏi, Server trả lời rồi đóng).
**WebSocket** là kết nối 2 chiều duy trì liên tục (Persistent TCP Connection). Server có thể chủ động `push` tin nhắn xuống Client mà không cần Client phải hỏi.

---

## 🏗️ Phần 2: System Design — Real-time Chat Architecture

### 2.1. Vấn đề của 1 Server
Nếu chỉ có 1 NodeJS Server, mọi thứ rất dễ. User A và User B cùng kết nối WebSocket tới Server 1. Server 1 nhận tin của A, truyền thẳng qua connection của B.

**Nhưng nếu ConnectMe có 5 Servers (Scale ngang - Horizontal Scaling)?**
- User A kết nối tới Server 1.
- User B kết nối tới Server 2.
- A gửi tin nhắn cho B tới Server 1. Làm sao Server 1 chuyển cho Server 2 để đưa cho B?

### 2.2. Giải pháp: Redis Pub/Sub

```mermaid
graph TD
    A[User A] -- WebSocket --> B[Chat Server 1]
    C[User B] -- WebSocket --> D[Chat Server 2]
    
    B -- "Publish: Channel(B)" --> E[(Redis Pub/Sub)]
    D -- "Subscribe: Channel(B)" --> E
    
    E -- "Message" --> D
    D -- "Push WebSockets" --> C
```

**Cách hoạt động:**
1. Mỗi Chat Server khi khởi động, sẽ Subscribe vào Redis với các Channel tương ứng với User đang kết nối với nó.
2. User A nhắn cho User B (B đang ở Server 2).
3. Server 1 đẩy tin nhắn vào Redis `Publish "chat:user_B" "Hello"`.
4. Redis broadcast tin nhắn này cho tất cả Server đang Subscribe `chat:user_B`.
5. Server 2 nhận được, lấy tin nhắn và đẩy xuống User B qua WebSocket.

### 2.3. Code Mockup (NodeJS + Redis)

::: code-group

```javascript [Node.js (Server)]
const WebSocket = require('ws');
const Redis = require('ioredis');

// 1. Setup Redis Publisher & Subscriber
const pub = new Redis(process.env.REDIS_URL);
const sub = new Redis(process.env.REDIS_URL);

const wss = new WebSocket.Server({ port: 8080 });
const clients = new Map(); // Kết nối cục bộ trên Server này

wss.on('connection', (ws, req) => {
  // Lấy userId từ token (Giả lập)
  const userId = req.url.split('?userId=')[1]; 
  clients.set(userId, ws);

  // Khi User này kết nối, Server này subscribe vào channel của họ
  sub.subscribe(`user_channel:${userId}`);

  ws.on('message', (message) => {
    const data = JSON.parse(message);
    const { toUserId, text } = data;
    
    // Lưu vào DB (Cassandra/Postgres) ở đây
    
    // Bắn message qua Redis Pub/Sub cho hệ thống mạng
    pub.publish(`user_channel:${toUserId}`, JSON.stringify({
      from: userId,
      text: text
    }));
  });

  ws.on('close', () => {
    clients.delete(userId);
    sub.unsubscribe(`user_channel:${userId}`);
  });
});

// 2. Xử lý tin nhắn từ Redis Pub/Sub đổ về
sub.on('message', (channel, message) => {
  const targetUserId = channel.split(':')[1];
  
  // Nếu User đang kết nối ở Server này, bắn WebSocket xuống
  if (clients.has(targetUserId)) {
    clients.get(targetUserId).send(message);
  }
});
```

:::

### 2.4. Lưu trữ tin nhắn (Database Layer)
Chat tạo ra lượng dữ liệu Write khổng lồ.
- PostgreSQL/MySQL sẽ thắt cổ chai nếu chèn 10,000 dòng/giây.
- Giải pháp phổ biến (Discord, Facebook messenger): Dùng **Cassandra** hoặc **HBase** (NoSQL Wide-Column) — tối ưu hóa cực tốt cho High Write Throughput.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Câu hỏi thiết kế (Interview)
Làm sao bạn xử lý tính năng "Đã xem" (Read Receipts)? Nếu mỗi lần user lướt qua tin nhắn lại bắn 1 request lên server thì server sẽ sập!
**Hint:** Dùng Debounce ở Client và Batch Update ở Server.
:::

::: warning 🎯 Bài tập: Cấu trúc JSON Message
Hãy tự thiết kế payload JSON cho một tin nhắn Chat. Bạn cần gửi đi những field nào? (ID, sender, receiver, timestamp, content, type...).
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu sự khác biệt giữa Polling (REST) và WebSockets
- [ ] Hiểu mô hình Pub/Sub giải quyết bài toán scale Chat Server thế nào
- [ ] Giải thích được vai trò của Redis trong kiến trúc phân tán

**Ngày tiếp theo:** [Day 13: Merge K Lists + News Feed →](/dsa/tuan-2/day-13)
