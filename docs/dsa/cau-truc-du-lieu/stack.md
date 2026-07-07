# Stack (Ngăn xếp)

> 💡 **Khái niệm**: Stack là cấu trúc dữ liệu tuyến tính hoạt động theo nguyên tắc **LIFO (Last In, First Out - Vào sau ra trước)**.

*(Lưu ý: Nội dung này mở rộng từ [Day 5: Stack + Undo/Redo](/dsa/tuan-1/day-5) trong Lộ trình 30 ngày).*

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Xếp sách vào thùng hoặc chồng đĩa ăn ở nhà hàng. Cuốn sách cuối cùng bạn bỏ vào thùng sẽ là cuốn sách đầu tiên bạn phải lấy ra nếu muốn lấy đồ bên dưới. 

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Push (Thêm) | **O(1)** | Thêm vào đỉnh (Top) |
| Pop (Xóa) | **O(1)** | Lấy từ đỉnh (Top) |
| Peek (Xem) | **O(1)** | Nhìn xem phần tử đỉnh là gì, không xóa |

---

## 2. Ứng dụng trong ConnectMe & System

Stack xuất hiện ở mức độ sâu nhất của hệ điều hành và trình duyệt:
- **Undo / Redo (Hoàn tác):** Bấm `Ctrl + Z` để khôi phục thao tác vừa làm.
- **Browser History:** Bấm nút Back trên trình duyệt để quay lại trang web gần nhất.
- **Call Stack (Ngăn xếp gọi hàm):** Khi hàm `A` gọi hàm `B`, hàm `B` gọi hàm `C`. JS Engine dùng Call Stack để nhớ rằng chạy xong `C` thì quay lại `B`, xong `B` thì quay lại `A`. (Nếu đệ quy vô hạn sẽ gây lỗi `Stack Overflow`).
- **Phân tích cú pháp (Parsing):** Trình duyệt đọc mã HTML để check xem các thẻ `<div>` đã có thẻ đóng `</div>` tương ứng chưa.

---

## 3. Code Implementation

Stack có thể được tạo bằng Array (Mảng) hoặc Linked List (Danh sách liên kết). Trong thực tế, dùng Array là đủ và nhanh nhất nhờ cơ chế bộ nhớ liên tiếp.

::: code-group

```javascript [JavaScript]
class Stack {
  constructor() {
    this.items = []; // Dùng Array làm core
  }

  // Push: Thêm vào O(1)
  push(element) {
    this.items.push(element);
  }

  // Pop: Lấy ra O(1)
  pop() {
    if (this.isEmpty()) return null;
    return this.items.pop();
  }

  // Peek: Xem phần tử trên cùng O(1)
  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

// Ứng dụng check Valid Parentheses (Dấu ngoặc hợp lệ)
// Phổ biến trong LeetCode
function isValid(s) {
  const stack = [];
  const map = {
    '(': ')',
    '[': ']',
    '{': '}'
  };

  for (const char of s) {
    if (map[char]) {
      // Nếu là dấu mở, cho dấu đóng kỳ vọng vào Stack
      stack.push(map[char]);
    } else {
      // Nếu là dấu đóng, check xem có khớp đỉnh Stack không
      if (stack.pop() !== char) return false;
    }
  }
  
  return stack.length === 0;
}

console.log(isValid("{[()]}")); // true
console.log(isValid("{[(])}")); // false
```

```python [Python]
# Trong Python, List có sẵn append() và pop() O(1), nên xài luôn làm Stack
stack = []

stack.append('A') # Push
stack.append('B')

print(stack[-1]) # Peek: 'B'
print(stack.pop()) # Pop: 'B'
```
:::

## 4. Best Practices & Cạm Bẫy
- Đừng dùng `unshift()` (JS) hoặc `insert(0)` (Python) để giả lập Stack. Như thế thao tác Thêm sẽ tốn O(N). Hãy luôn push/pop ở CUỐI mảng để đạt O(1).
- Nếu dữ liệu đẩy vào Stack cực lớn, Array có thể gây giật lag (spike lag) khi nó phải resize cấp phát lại bộ nhớ ngầm. Ở hệ thống yêu cầu độ trễ siêu thấp (Real-time C++ Game), người ta implement Stack bằng **Linked List**.
