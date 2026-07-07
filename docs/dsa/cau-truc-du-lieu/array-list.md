# Array / List (Mảng / Danh Sách)

> 💡 **Khái niệm**: Array là cấu trúc dữ liệu nền tảng nhất. Nó lưu trữ các phần tử nằm liên tiếp nhau trong bộ nhớ RAM, cho phép truy xuất (đọc) cực nhanh.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Tưởng tượng một dãy tủ locker (tủ đồ) ở phòng gym, mỗi tủ có một con số thứ tự (index) từ 0, 1, 2... Nếu bạn biết đồ của mình ở tủ số 5, bạn có thể đi thẳng đến đó mở ra ngay lập tức mà không cần mở các tủ trước.

**Phân loại:**
- **Static Array (Mảng tĩnh):** Kích thước cố định. Bạn xin hệ điều hành 10 ô nhớ thì chỉ chứa được 10 phần tử. (Thường thấy ở C/C++).
- **Dynamic Array / List (Mảng động):** Tự động co giãn (resize). Khi đầy, nó tạo một mảng mới bự gấp đôi, copy đồ cũ sang và nhét đồ mới vào. (Ví dụ: `Array` trong Javascript, `List` trong Python, `ArrayList` trong Java).

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Đọc (Access) | **O(1)** | Đi thẳng tới vị trí `index`. |
| Thêm/Xóa cuối | **O(1)** | (Khấu hao/Amortized) cho Dynamic Array. |
| Thêm/Xóa ở đầu hoặc giữa | **O(n)** | Phải dời (shift) tất cả các phần tử phía sau lên/xuống 1 ô. |
| Tìm kiếm (Search) | **O(n)** | Quét từ đầu đến cuối nếu mảng chưa sắp xếp. |

---

## 2. Ứng dụng trong ConnectMe

Trong ứng dụng mạng xã hội, Array được sử dụng ở khắp mọi nơi:
- **News Feed Timeline:** Danh sách các bài viết được load về từ API: `[Post1, Post2, Post3]`.
- **Carousel Hình Ảnh:** Danh sách URL hình ảnh trong một bài đăng: `['img1.jpg', 'img2.jpg']`.
- **Buffer / Batching:** Gom 100 log sự kiện vào một mảng rồi đẩy (bulk insert) vào Database 1 lần để tiết kiệm băng thông.

---

## 3. Code Implementation

::: code-group

```javascript [JavaScript]
// JS Array thực chất là Dynamic Array, có sẵn mọi methods.
const users = ['Alice', 'Bob', 'Charlie'];

// Đọc (O(1))
console.log(users[1]); // 'Bob'

// Thêm vào cuối (O(1) amortized)
users.push('David'); 

// Xóa ở cuối (O(1))
users.pop(); 

// 🚨 Thêm vào ĐẦU (O(n) - Rất chậm nếu mảng lớn)
users.unshift('Eve'); // Phải đẩy Alice, Bob, Charlie lùi lại 1 ô

// 🚨 Xóa ở giữa (O(n))
users.splice(1, 1); // Xóa 1 phần tử từ index 1

// Lọc dữ liệu (Filter) - O(n)
const searchResult = users.filter(name => name.includes('A'));
```

```python [Python]
# Python List là Dynamic Array
users = ['Alice', 'Bob', 'Charlie']

# Đọc (O(1))
print(users[1]) # 'Bob'

# Thêm vào cuối (O(1) amortized)
users.append('David')

# Xóa ở cuối (O(1))
users.pop()

# Thêm vào đầu (O(n)) - Trong Python, list.insert(0) tốn O(n)
users.insert(0, 'Eve')

# Lọc dữ liệu (List Comprehension)
search_result = [name for name in users if 'A' in name]
```
:::

## 4. Best Practices & Cạm Bẫy
- **❌ Tránh dùng `unshift()` hoặc `shift()` (JS) hoặc `insert(0)` (Python) trên mảng lớn:** Nếu mảng có 1 triệu phần tử, việc thêm vào đầu sẽ bắt CPU phải thực hiện 1 triệu phép dịch chuyển bộ nhớ. Dùng **Linked List** hoặc **Queue** nếu bắt buộc phải thêm/xóa ở 2 đầu liên tục.
- **✅ Tối ưu bộ nhớ:** Trong các hệ thống hiệu năng cao (Game Engine, WebRTC, Xử lý ảnh), hãy dùng **Typed Arrays** (`Int32Array`, `Float64Array` trong JS) thay vì Array thông thường để ngăn chặn việc cấp phát bộ nhớ thừa thãi.
