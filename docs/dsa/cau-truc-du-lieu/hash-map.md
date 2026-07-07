# Hash Map / Object / Dictionary

> 💡 **Khái niệm**: Bảng băm (Hash Table/Map) là cấu trúc dữ liệu cho phép lưu trữ và truy xuất dữ liệu theo dạng Cặp Khóa-Giá Trị (Key-Value) với tốc độ **O(1)** thần thánh.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Giống như danh bạ điện thoại. Bạn không mở từng trang để tìm số của "Nam" (O(n)). Bạn biết "Nam" bắt đầu chữ N, bạn lật thẳng đến phần chữ N.
Hash Map dùng một **Hàm băm (Hash Function)** để biến chuỗi Key ("Nam") thành một con số Index (ví dụ: `42`). Giá trị (số điện thoại) sẽ được lưu thẳng vào ô nhớ số 42.

**Collision (Đụng độ Hash):**
Nếu "Nam" và "Nga" bị hàm băm biến thành cùng một số Index `42`, chuyện gì xảy ra? Bảng băm giải quyết bằng cách tạo một **Linked List** tại ô số 42. Lúc này ô 42 sẽ chứa: `[Nam: 090...] -> [Nga: 091...]`. (Nếu đụng độ quá nhiều, hiệu suất từ O(1) sẽ rớt xuống O(n)).

### Big O Analysis

| Thao tác | Độ phức tạp (Average) | Độ phức tạp (Worst case) | Giải thích |
|----------|------------------------|--------------------------|------------|
| Đọc (Get) | **O(1)** | O(n) | Tính Hash -> Truy cập index |
| Ghi (Set) | **O(1)** | O(n) | Tính Hash -> Ghi vào index |
| Xóa (Delete)| **O(1)** | O(n) | Tính Hash -> Xóa ở index |
| Space | O(n) | O(n) | Tốn khá nhiều bộ nhớ dư thừa |

---

## 2. Ứng dụng trong ConnectMe

Hash Map là "vị vua" trong Backend Development:
- **Caching (Redis):** Redis chính là một Hash Map khổng lồ trên RAM. `GET session:user_123` trả về ngay lập tức.
- **Loại bỏ trùng lặp:** Kiểm tra xem `email` người dùng đăng ký đã có trong hệ thống chưa?
- **Đếm tần suất:** Đếm số lượng hashtag xuất hiện trong văn bản.
- **Phân giải URL (URL Shortener):** Lưu mapping giữa URL ngắn (`bit.ly/xyz`) và URL thật.

---

## 3. Code Implementation

::: code-group

```javascript [JavaScript]
// JS có 2 loại Hash Map: Object (truyền thống) và Map (ES6)

// --- DÙNG MAP (Khuyên dùng cho dữ liệu động) ---
const userSessions = new Map();

// O(1) Insert
userSessions.set('session_abc123', { userId: 1, name: 'Alice' });

// O(1) Đọc
const session = userSessions.get('session_abc123');
console.log(session.name); // 'Alice'

// O(1) Check tồn tại
if (userSessions.has('session_abc123')) {
  // Thực hiện logic
}

// O(1) Delete
userSessions.delete('session_abc123');


// --- ỨNG DỤNG ĐẾM SỐ LƯỢNG (Frequency Counter) ---
const hashtags = ["#js", "#js", "#python", "#go", "#js"];
const freq = new Map();

for (const tag of hashtags) {
  freq.set(tag, (freq.get(tag) || 0) + 1);
}
// freq: { "#js" => 3, "#python" => 1, "#go" => 1 }
```

```python [Python]
# Python gọi Hash Map là Dictionary (dict)

user_sessions = {}

# O(1) Insert
user_sessions['session_abc123'] = {'user_id': 1, 'name': 'Alice'}

# O(1) Đọc
session = user_sessions.get('session_abc123')

# O(1) Check tồn tại
if 'session_abc123' in user_sessions:
    pass

# Tối ưu Đếm số lượng bằng collections.Counter
from collections import Counter
hashtags = ["#js", "#js", "#python", "#go", "#js"]
freq = Counter(hashtags)
# freq: Counter({'#js': 3, '#python': 1, '#go': 1})
```
:::

## 4. Best Practices & Cạm Bẫy
- **JS Object vs JS Map:** 
  - Trong Javascript, dùng `Object {}` nếu bạn biết trước các key (ví dụ config, DTO). 
  - Dùng `Map` nếu bạn liên tục thêm/xóa key hoặc nếu key không phải là String (Map cho phép key là Object/Function). Map được tối ưu tốt hơn cho các thao tác read/write liên tục.
- **Memory Leak:** Đưa dữ liệu vào Map mà quên Delete khi không dùng sẽ gây tràn RAM (Memory Leak). Nếu cần liên kết vòng (circular), hãy dùng `WeakMap` để hệ thống tự động Garbage Collection (Dọn rác).
