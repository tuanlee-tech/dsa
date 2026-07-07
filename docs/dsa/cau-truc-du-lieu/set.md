# Set (Tập Hợp)

> 💡 **Khái niệm**: Set là một cấu trúc dữ liệu lưu trữ các phần tử **DUY NHẤT (Không trùng lặp)**. Về bản chất, nó chính là một Hash Map nhưng chỉ lưu Key mà không lưu Value.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Giống như danh sách khách VIP tham gia sự kiện. Nếu một người đã có tên trong danh sách, việc thêm tên người đó lần thứ 2 sẽ bị bỏ qua. Không thể có 2 người giống hệt nhau trong danh sách VIP.

Vì bên dưới Set sử dụng Hashing, các phép toán kiểm tra xem một phần tử đã tồn tại chưa (`has`, `contains`) diễn ra với tốc độ **O(1)**.

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Thêm (Add) | **O(1)** | Tính Hash, thêm vào (Bỏ qua nếu trùng) |
| Xóa (Delete)| **O(1)** | Xóa theo giá trị |
| Check (Has) | **O(1)** | Cực nhanh so với `Array.includes()` là O(n) |

---

## 2. Ứng dụng trong ConnectMe

- **Loại bỏ trùng lặp (Deduplication):** User A nhấn Like bài viết nhiều lần, nhưng Database chỉ được phép lưu 1 lượt Like.
- **Danh sách User Online:** Lưu các User_ID đang mở WebSockets.
- **Kiểm tra theo dõi (Follow check):** Check xem User A đã follow User B chưa trước khi hiển thị nút "Unfollow".
- **Phép toán tập hợp:** Tìm bạn chung (Giao - Intersection) của 2 tập hợp bạn bè.

---

## 3. Code Implementation

::: code-group

```javascript [JavaScript]
const onlineUsers = new Set();

// Thêm phần tử - O(1)
onlineUsers.add(101);
onlineUsers.add(102);
onlineUsers.add(101); // Bị bỏ qua, không báo lỗi

console.log(onlineUsers.size); // 2

// Kiểm tra tồn tại - O(1)
console.log(onlineUsers.has(101)); // true

// Xóa phần tử - O(1)
onlineUsers.delete(102);

// --- ỨNG DỤNG LOẠI BỎ TRÙNG LẶP MẢNG ---
const tags = ['js', 'python', 'js', 'go'];
const uniqueTags = [...new Set(tags)]; // ['js', 'python', 'go']

// --- TÌM BẠN CHUNG (Intersection) ---
const friendsA = new Set([1, 2, 3, 4]);
const friendsB = new Set([3, 4, 5, 6]);

const mutualFriends = new Set([...friendsA].filter(x => friendsB.has(x)));
// Set { 3, 4 }
```

```python [Python]
online_users = set()

# Thêm phần tử
online_users.add(101)
online_users.add(102)
online_users.add(101) # Bỏ qua

# Kiểm tra tồn tại
if 101 in online_users:
    print("User is online")

# Loại bỏ trùng lặp mảng
tags = ['js', 'python', 'js', 'go']
unique_tags = list(set(tags))

# --- TÌM BẠN CHUNG (Toán tử Set siêu tiện lợi) ---
friendsA = {1, 2, 3, 4}
friendsB = {3, 4, 5, 6}

# Giao (Intersection)
mutual = friendsA & friendsB # {3, 4}

# Hợp (Union)
all_friends = friendsA | friendsB # {1, 2, 3, 4, 5, 6}

# Hiệu (Difference - Thuộc A nhưng không thuộc B)
only_A = friendsA - friendsB # {1, 2}
```
:::

## 4. Best Practices & Cạm Bẫy
- **Array.includes() vs Set.has():** 
  Nếu bạn có một danh sách `Banned_IPs` chứa 10,000 IP bị cấm. Khi một request tới, thay vì dùng mảng `if (banned.includes(ip))` (O(N) rất chậm), hãy dùng `if (bannedSet.has(ip))` (O(1)). Sự khác biệt về hiệu năng (Perf) là cực kỳ lớn ở quy mô Web scale!
- Khác với Array, Set **KHÔNG ĐẢM BẢO THỨ TỰ** lưu trữ trong đa số ngôn ngữ (JS có giữ thứ tự thêm vào, nhưng Python, C++ Hash Set thì không). Nếu bạn cần truy xuất bằng index (`set[3]`), Set không làm được.
