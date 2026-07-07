# Day 6: Queue + Notification System

> 💡 **Pattern ngày hôm nay**: *"Mọi thứ đều bắt đầu từ cấu trúc dữ liệu đúng — chọn sai cấu trúc = chọn sai nền móng nhà."*

## 🎬 Tình Huống ConnectMe

> *"Có người nổi tiếng vừa đăng bài trên ConnectMe, 10,000 users đang online vào like/comment. Server quá tải vì cố gắng gửi 10,000 notifications cùng một lúc. Làm sao để server không sập và gửi thông báo theo đúng thứ tự?"*

**Tuần này:** Foundation | **Ngày:** 6/30 | **Độ khó:** Easy | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Queue (FIFO)

### 1.1. Khái niệm cốt lõi

**Analogy:** Xếp hàng ở siêu thị — ai đến trước được thanh toán trước.

**Queue** hoạt động theo nguyên tắc **FIFO (First In, First Out)**.

### 1.2. Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Enqueue (Thêm) | O(1) | Thêm vào cuối hàng (rear) |
| Dequeue (Xóa) | O(1) | Lấy từ đầu hàng (front) |
| Peek (Xem) | O(1) | Xem phần tử đầu tiên |
| Space | O(n) | Lưu n phần tử |

**Khi nào dùng Queue?**
- ✅ Xử lý Notification, Message queue, Email queue
- ✅ Task Scheduling (CPU task, Print spooler)
- ✅ Thuật toán BFS (Breadth-First Search)

**Khi nào KHÔNG dùng?**
- ❌ Cần xử lý các task có độ ưu tiên khác nhau → Dùng Priority Queue (Heap)
- ❌ Cần Undo/LIFO → Dùng Stack

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// Queue Implementation cho Notification System
class NotificationQueue {
  constructor() {
    this.queue = [];
    this.head = 0; // Tối ưu O(1) dequeue thay vì dùng shift() O(n)
  }

  // Thêm vào cuối hàng — O(1)
  enqueue(notification) {
    this.queue.push(notification);
  }

  // Lấy ra từ đầu hàng — O(1)
  dequeue() {
    if (this.isEmpty()) return null;
    const item = this.queue[this.head];
    this.head++;
    
    // Dọn dẹp memory định kỳ (tùy chọn)
    if (this.head > 100) {
      this.queue = this.queue.slice(this.head);
      this.head = 0;
    }
    
    return item;
  }

  isEmpty() {
    return this.head >= this.queue.length;
  }
}

const nQueue = new NotificationQueue();
nQueue.enqueue({ userId: 1, text: "Bob liked your post" });
nQueue.enqueue({ userId: 1, text: "Alice commented" });

console.log(nQueue.dequeue()); // Bob liked your post
```

```python [Python]
from collections import deque

# Trong Python, deque (Double Ended Queue) tối ưu O(1) cho cả 2 đầu
class NotificationQueue:
    def __init__(self):
        self.queue = deque()
        
    def enqueue(self, item):
        self.queue.append(item)
        
    def dequeue(self):
        if not self.queue:
            return None
        return self.queue.popleft() # O(1)
```

```typescript [TypeScript]
interface Notification {
  userId: number;
  text: string;
}

class NotificationQueue {
  private queue: Notification[] = [];
  private head = 0;

  enqueue(item: Notification): void {
    this.queue.push(item);
  }

  dequeue(): Notification | null {
    if (this.head >= this.queue.length) return null;
    const item = this.queue[this.head];
    this.head++;
    return item;
  }
}
```

:::

---

## 🏗️ Phần 2: System Design — Message Broker

Trong môi trường phân tán thực tế, Array Queue trong RAM là không đủ (nếu server crash sẽ mất hết notification). Chúng ta dùng Message Brokers chuyên dụng: **RabbitMQ, Apache Kafka, AWS SQS**.

### 2.1. Pub/Sub Model

- **Publisher**: User tạo comment → Bắn Event vào Queue.
- **Broker (Queue)**: RabbitMQ giữ message an toàn.
- **Subscriber**: Notification Worker (chạy nền) kéo từng message ra và xử lý dần (push notification lên mobile, gửi email).

Điều này giúp API Server phản hồi ngay lập tức cho User A, không cần đợi gửi email cho User B.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Implement Queue using Stacks (LeetCode #232 - Easy)
Thiết kế một Queue chỉ dùng 2 Stacks.
:::

::: warning 🎯 Bài tập 2: Sliding Window Maximum (LeetCode #239 - Hard)
Tìm giá trị lớn nhất trong cửa sổ trượt (sliding window) dùng Deque (Double Ended Queue).
:::

---

## 📋 Checklist Tự Đánh Giá
- [ ] Phân biệt được O(1) Dequeue và tại sao `array.shift()` trong JS lại là O(n)
- [ ] Hiểu ứng dụng của Message Broker
- [ ] Biết khái niệm Pub/Sub

**Ngày tiếp theo:** [Day 7: Review Tuần 1 + Mini Project →](/dsa/tuan-1/day-7)
