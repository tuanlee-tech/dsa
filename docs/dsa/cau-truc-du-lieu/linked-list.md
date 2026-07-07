# Linked List (Danh sách liên kết)

> 💡 **Khái niệm**: Linked List là một chuỗi các "Nút" (Nodes). Mỗi Nút chứa dữ liệu và một "con trỏ" (pointer) trỏ đến Nút tiếp theo. Khác với Array, Linked List không cần nằm liên tiếp trong bộ nhớ (RAM).

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Cuộc thi truy tìm kho báu (Scavenger Hunt). Bạn nhận được manh mối số 1. Trong manh mối số 1 có ghi địa điểm của manh mối số 2. Bạn phải đi đến số 2 mới biết đường đến số 3. Bạn không thể "nhảy cóc" thẳng đến số 3 nếu chưa qua số 2.

**Phân loại:**
- **Singly Linked List (Liên kết đơn):** Nút chỉ biết Nút đứng sau nó `[A -> B -> C]`.
- **Doubly Linked List (Liên kết đôi):** Nút biết cả Nút đứng trước và sau nó `[A <-> B <-> C]`. Hỗ trợ duyệt ngược.

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Đọc (Access) | **O(n)** | Phải dò từ Head đến vị trí mong muốn. Rất chậm! |
| Thêm/Xóa ở ĐẦU | **O(1)** | Nhanh hơn Array rất nhiều, chỉ cần đổi con trỏ. |
| Thêm/Xóa ở GIỮA | **O(n)** | Phải tốn O(n) để đi tìm điểm giữa, sau đó thêm/xóa tốn O(1). |
| Tìm kiếm (Search)| **O(n)** | Quét tuần tự. |

---

## 2. Ứng dụng trong ConnectMe & System

Vì điểm yếu trí mạng là O(N) khi đọc dữ liệu, Linked List RẤT ÍT khi được dùng trực tiếp trong Web Application (Bạn hầu như luôn xài Array). Nhưng nó là "vật liệu xây dựng" cho các cấu trúc cấp cao hơn:
- **Ngầm bên dưới Queue:** Giải quyết vấn đề thao tác `shift()` bị O(n) của mảng (JS Array).
- **Ngầm bên dưới Hash Map:** Xử lý đụng độ (Collision) bằng Chaining.
- **LRU Cache:** Kết hợp Doubly Linked List với Hash Map để tạo bộ nhớ đệm tự động dọn dẹp O(1).
- **Blockchain:** Công nghệ Blockchain thực chất là một dạng Linked List khổng lồ (với pointer là mã Hash của block trước).

---

## 3. Code Implementation

::: code-group

```javascript [JavaScript (Singly Linked List)]
// Định nghĩa 1 Nút
class Node {
  constructor(value) {
    this.value = value;
    this.next = null; // Trỏ tới Nút tiếp theo
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  // Thêm vào cuối - O(1) nhờ có con trỏ Tail
  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
  }

  // Thêm vào đầu - O(1) (Nhanh hơn Array.unshift() gấp vạn lần)
  prepend(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length++;
  }
  
  // Duyệt và in ra - O(n)
  print() {
    let current = this.head;
    const result = [];
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    console.log(result.join(' -> '));
  }
}

const list = new LinkedList();
list.append(10);
list.append(20);
list.prepend(5);
list.print(); // "5 -> 10 -> 20"
```

```python [Python (Doubly Linked List)]
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None
        self.prev = None # Con trỏ về nút trước

class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def append(self, value):
        new_node = Node(value)
        if not self.head:
            self.head = new_node
            self.tail = new_node
        else:
            self.tail.next = new_node
            new_node.prev = self.tail
            self.tail = new_node
            
    # Có thể duyệt ngược rất dễ dàng nhờ .prev
```
:::

## 4. Kỹ thuật phỏng vấn: The "Runner" Technique
Trong các câu hỏi phỏng vấn thuật toán về Linked List (Ví dụ: Tìm điểm giữa, Tìm chu trình/Cycle detection), bạn không thể dùng hàm `length/2`. Kỹ thuật xịn nhất là **Hai con trỏ (Two Pointers / Fast & Slow)**:
- Rùa (Slow) bước 1 bước.
- Thỏ (Fast) bước 2 bước.
- Khi Thỏ chạy tới đích (Null), Rùa sẽ vừa vặn đứng ngay điểm chính giữa của Linked List. Nếu có vòng lặp vô tận (Cycle), Thỏ chắc chắn sẽ đuổi kịp và đụng trúng Rùa.
