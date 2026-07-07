# Day 5: Stack + Undo/Redo System

> 💡 **Pattern ngày hôm nay**: *"Mọi thứ đều bắt đầu từ cấu trúc dữ liệu đúng — chọn sai cấu trúc = chọn sai nền móng nhà."*

## 🎬 Tình Huống ConnectMe

> *"User vô tình xóa bài viết dài 1000 chữ và phàn nàn rầm rĩ. PM yêu cầu thêm tính năng 'Hoàn tác (Undo)' trong vòng 30 giây, giống hệt cách Gmail hoàn tác email vừa gửi. Làm sao để quản lý các thao tác này hiệu quả?"*

**Tuần này:** Foundation | **Ngày:** 5/30 | **Độ khó:** Easy | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Stack (LIFO)

### 1.1. Khái niệm cốt lõi

**Analogy:** Chồng đĩa trong nhà hàng — bạn chỉ có thể lấy đĩa ở trên cùng (pop) và để đĩa mới lên trên cùng (push). Đĩa cuối cùng bỏ vào là đĩa đầu tiên lấy ra.

**Stack** hoạt động theo nguyên tắc **LIFO (Last In, First Out)**.

### 1.2. Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Push (Thêm) | O(1) | Thêm vào đỉnh stack |
| Pop (Xóa) | O(1) | Lấy từ đỉnh stack |
| Peek/Top (Xem) | O(1) | Xem đỉnh stack, không xóa |
| Space | O(n) | Lưu n phần tử |

**Khi nào dùng Stack?**
- ✅ Undo/Redo features
- ✅ Browser History (Back/Forward)
- ✅ Phân tích cú pháp (Bracket matching, HTML tags)
- ✅ Call Stack trong lập trình đệ quy (Recursion)

**Khi nào KHÔNG dùng?**
- ❌ Cần truy cập phần tử ở giữa → Dùng Array/List
- ❌ Cần xử lý theo thứ tự đến trước phục vụ trước → Dùng Queue

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// Stack implementation cho ConnectMe Undo/Redo
class ActionStack {
  constructor(maxSize = 50) {
    this.stack = [];
    this.maxSize = maxSize;
  }

  // Push thao tác mới — O(1)
  push(action) {
    if (this.stack.length >= this.maxSize) {
      this.stack.shift(); // Xóa phần tử cũ nhất nếu đầy
    }
    this.stack.push(action);
  }

  // Pop thao tác cuối — O(1)
  pop() {
    if (this.isEmpty()) return null;
    return this.stack.pop();
  }

  peek() {
    if (this.isEmpty()) return null;
    return this.stack[this.stack.length - 1];
  }

  isEmpty() {
    return this.stack.length === 0;
  }
}

// === Test Undo/Redo ===
const undoStack = new ActionStack();
const redoStack = new ActionStack();

function executeAction(action) {
  console.log(`Executing: ${action.type}`);
  undoStack.push(action);
  // Clear redo stack khi có action mới
  while (!redoStack.isEmpty()) redoStack.pop(); 
}

function undo() {
  const action = undoStack.pop();
  if (action) {
    console.log(`Undoing: ${action.type}`);
    redoStack.push(action);
  }
}

executeAction({ type: "CREATE_POST", postId: 1 });
executeAction({ type: "DELETE_POST", postId: 1 });
undo(); // Undoing: DELETE_POST
```

```python [Python]
class ActionStack:
    def __init__(self, max_size=50):
        self.stack = []
        self.max_size = max_size
        
    def push(self, action):
        if len(self.stack) >= self.max_size:
            self.stack.pop(0)
        self.stack.append(action)
        
    def pop(self):
        if not self.stack:
            return None
        return self.stack.pop()
        
    def is_empty(self):
        return len(self.stack) == 0

# Test
undo_stack = ActionStack()
undo_stack.push({"type": "DELETE_POST", "post_id": 1})
print(undo_stack.pop()) # {'type': 'DELETE_POST', 'post_id': 1}
```

```typescript [TypeScript]
interface Action {
  type: string;
  payload: any;
}

class ActionStack {
  private stack: Action[] = [];
  
  constructor(private maxSize: number = 50) {}

  push(action: Action): void {
    if (this.stack.length >= this.maxSize) {
      this.stack.shift();
    }
    this.stack.push(action);
  }

  pop(): Action | null {
    return this.stack.pop() || null;
  }
}
```

:::

---

## 🏗️ Phần 2: System Design — Undo/Redo + Audit Log

### 2.1. Command Pattern & Event Sourcing

Thay vì ghi đè trực tiếp trạng thái vào Database, chúng ta ghi lại các "Sự kiện" (Events) vào một Stack.

- `Event`: Bài viết A được xóa lúc 10:05.
- `Undo`: Đảo ngược Event → Đổi trạng thái bài viết A thành "Active".

### 2.2. Soft Delete vs Hard Delete

Trong thực tế, "Xóa" bài viết không bao giờ là `DELETE FROM posts`. Đó là `Soft Delete`.

```sql
-- Database Schema cho Soft Delete
ALTER TABLE posts ADD COLUMN deleted_at TIMESTAMP NULL;

-- Thao tác xóa:
UPDATE posts SET deleted_at = NOW() WHERE id = 123;

-- Thao tác Undo:
UPDATE posts SET deleted_at = NULL WHERE id = 123;
```

---

## 🔗 Phần 3: Kết Nối DSA ↔ System Design

```
Stack (LIFO)   ──► Command Pattern ──► Undo/Redo logic
Array/List     ──► Event Log       ──► Audit Trail (Ai làm gì lúc nào)
```

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Valid Parentheses (LeetCode #20 - Easy)
Kiểm tra xem chuỗi ngoặc có hợp lệ không (ví dụ: `"{[]}"` hợp lệ, `"{[(])}"` không). Dùng Stack!
:::

::: warning 🎯 Bài tập 2: Min Stack (LeetCode #155 - Medium)
Thiết kế Stack hỗ trợ lấy ra phần tử nhỏ nhất trong O(1).
:::

---

## 📋 Checklist Tự Đánh Giá
- [ ] Implement Stack bằng Array hoặc Linked List
- [ ] Hiểu nguyên lý LIFO
- [ ] Phân biệt được Soft Delete và Hard Delete

**Ngày tiếp theo:** [Day 6: Queue + Notification →](/dsa/tuan-1/day-6)
