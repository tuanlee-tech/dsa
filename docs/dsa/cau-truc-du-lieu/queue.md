# Queue (Hàng đợi)

> 💡 **Khái niệm**: Queue là cấu trúc dữ liệu tuyến tính hoạt động theo nguyên tắc **FIFO (First In, First Out - Vào trước ra trước)**. Trái ngược với Stack (LIFO).

*(Lưu ý: Nội dung này mở rộng từ [Day 6: Queue + Notification](/dsa/tuan-1/day-6) trong Lộ trình 30 ngày).*

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Xếp hàng mua vé xem phim. Người đến trước (`enqueue`) sẽ được phục vụ trước và rời khỏi hàng trước (`dequeue`). Người mới tới phải đứng ở cuối hàng.

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Enqueue (Thêm) | **O(1)** | Thêm vào cuối hàng (Rear/Tail) |
| Dequeue (Xóa) | **O(1)** | Lấy từ đầu hàng (Front/Head) |
| Peek (Xem) | **O(1)** | Nhìn người đứng đầu hàng |

---

## 2. Ứng dụng trong ConnectMe & System

Queue là xương sống của các kiến trúc Hệ thống phân tán và Đa luồng (Concurrency):
- **Message Broker:** RabbitMQ, Kafka, AWS SQS đều là những "Queue" khổng lồ. Ứng dụng cho việc gửi Email bất đồng bộ, đẩy Notification.
- **Task Scheduling:** Node.js Event Loop dùng các Queue (Macrotask/Microtask) để quản lý các hàm Callback (như `setTimeout`, `Promises`) chạy theo thứ tự.
- **Rate Limiting:** Hàng đợi request, không cho server bị quá tải (dòng chảy request).
- **Thuật toán BFS:** Duyệt đồ thị (Graph) và cây (Tree) theo chiều rộng (Tìm bạn chung trên MXH, đường đi ngắn nhất).

---

## 3. Code Implementation

**LỖI SAI CHẾT NGƯỜI (Rất hay trượt Phỏng vấn):**
Trong Javascript, nếu dùng mảng (`Array`) làm Queue bằng cách `push()` (thêm) và `shift()` (lấy từ đầu), thao tác `shift()` sẽ tốn **O(N)** thời gian vì JS Engine phải kéo n-1 phần tử còn lại lên trước.
Với Queue 100,000 phần tử, `shift()` sẽ làm Server treo (CPU bound). Phải tự viết một class Queue dùng *con trỏ Head* hoặc dùng Linked List.

::: code-group

```javascript [JavaScript]
// Array Queue (Optimized O(1) Dequeue using Head Pointer)
class Queue {
  constructor() {
    this.items = [];
    this.head = 0; // Con trỏ trỏ tới phần tử đầu tiên
  }

  // O(1)
  enqueue(element) {
    this.items.push(element);
  }

  // O(1) - KHÔNG DÙNG shift()
  dequeue() {
    if (this.isEmpty()) return null;
    const item = this.items[this.head];
    this.head++; 
    
    // Tùy chọn: Dọn rác khi khoảng trống đầu mảng quá lớn
    // Nếu mảng dài ra vô tận, sẽ tốn RAM. 
    // Khi nửa mảng là mảng rỗng, ta cắt (slice) nó đi.
    if (this.head > 100 && this.head >= this.items.length / 2) {
      this.items = this.items.slice(this.head);
      this.head = 0;
    }
    
    return item;
  }

  isEmpty() {
    return this.head >= this.items.length;
  }
}

const q = new Queue();
q.enqueue('Email_1');
q.enqueue('Email_2');
console.log(q.dequeue()); // 'Email_1'
```

```python [Python]
# Python cung cấp sẵn Deque (Double Ended Queue) siêu tối ưu
from collections import deque

queue = deque()

# Enqueue O(1)
queue.append('Email_1')
queue.append('Email_2')

# Dequeue O(1) - KHÔNG DÙNG list.pop(0) vì nó tốn O(N)
print(queue.popleft()) # 'Email_1'
```
:::

## 4. Các biến thể của Queue
- **Deque (Double-Ended Queue):** Cho phép thêm/xóa ở CẢ 2 đầu với tốc độ O(1). Dùng trong thuật toán *Sliding Window Maximum*.
- **Priority Queue (Heap):** Hàng đợi ưu tiên. Phần tử được xếp hàng dựa trên *độ ưu tiên* (VIP) thay vì thời gian đến. (Dùng xử lý Task khẩn cấp, Thuật toán Dijkstra).
- **Circular Queue (Ring Buffer):** Hàng đợi vòng tròn có kích thước cố định. Dùng rất nhiều trong phần cứng (Card mạng) hoặc xử lý luồng Video/Audio Streaming (Mảng quay vòng để không phải cấp phát RAM liên tục).
