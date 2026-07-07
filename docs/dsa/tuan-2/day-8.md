# Day 8: Binary Search + Pagination

> 💡 **Pattern tuần này**: *"Scale không phải là chạy nhanh hơn — là chọn đúng cách tổ chức dữ liệu để không phải chạy lại từ đầu."*

## 🎬 Tình Huống ConnectMe

> *"ConnectMe chạm mốc 1 triệu bài viết! API lấy feed cũ bằng offset pagination (`OFFSET 500000`) load mất tận 10 giây. User kêu ca. CTO bảo: 'Bỏ ngay OFFSET, chuyển sang Cursor-based dựa trên khái niệm Tìm Kiếm Nhị Phân (Binary Search) của B-Tree Database!'"*

**Tuần này:** Scale | **Ngày:** 8/30 | **Độ khó:** Easy | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Binary Search

### 1.1. Khái niệm cốt lõi

**Analogy:** Tìm số điện thoại trong danh bạ giấy. Bạn không lật từng trang (Linear Search O(n)). Bạn mở giữa cuốn sổ, nếu tên cần tìm nằm trước, bạn xé bỏ nửa sau và tiếp tục chia đôi nửa trước.

**Yêu cầu bắt buộc:** Dữ liệu phải được **SẮP XẾP TRƯỚC (Sorted)**.

### 1.2. Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Search | O(log n) | Kích thước mảng giảm một nửa mỗi bước |
| Space | O(1) | Không tốn thêm bộ nhớ (iterative) |

Với 1,000,000 dòng, Linear Search cần 1,000,000 bước. Binary Search cần **tối đa 20 bước** (2^20 ≈ 1,000,000).

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// Iterative Binary Search — O(log n) Time, O(1) Space
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    // Tránh tràn số với (left + right) trong ngôn ngữ khác
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === target) return mid;
    
    if (arr[mid] < target) {
      left = mid + 1; // Nửa phải
    } else {
      right = mid - 1; // Nửa trái
    }
  }
  return -1; // Không tìm thấy
}

console.log(binarySearch([1, 3, 5, 7, 9, 11, 15], 9)); // 4
```

```python [Python]
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = left + (right - left) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
            
    return -1
```

:::

---

## 🏗️ Phần 2: System Design — Database Index & Cursor Pagination

### 2.1. Tại sao OFFSET Pagination lại chậm ở Scale lớn?

```sql
SELECT * FROM posts ORDER BY id LIMIT 20 OFFSET 100000;
```
Database phải duyệt qua (Linear traversal) 100,000 records đầu tiên rồi ném đi, chỉ lấy 20 records. Độ phức tạp là **O(OFFSET)**. Offset càng to, tốc độ càng rùa.

### 2.2. B-Tree Index là một dạng Binary Search Tree

Khi bạn tạo `INDEX` trong Database (ví dụ PostgreSQL B-Tree Index), DB lưu trữ dữ liệu dưới dạng cây tìm kiếm sắp xếp. 

```sql
-- Dùng Cursor Pagination (Kỹ thuật Seek)
SELECT * FROM posts WHERE id > 100000 ORDER BY id LIMIT 20;
```
Nhờ B-Tree, Database dùng **Binary Search** để nhảy thẳng đến vị trí `id = 100000` trong **O(log N)** thời gian. Sau đó nó quét 20 records tiếp theo. 
**Tốc độ KHÔNG đổi dù bạn ở trang 1 hay trang 1 triệu.**

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Search Insert Position (LeetCode #35 - Easy)
Cho mảng đã sắp xếp và 1 số target, tìm vị trí target hoặc vị trí nên chèn vào để vẫn giữ nguyên thứ tự sắp xếp. O(log n).
:::

::: warning 🎯 Bài tập 2: Search in Rotated Sorted Array (LeetCode #33 - Medium)
Mảng bị xoay (ví dụ `[4,5,6,7,0,1,2]`). Tìm target trong mảng này với time O(log n).
:::

## 📋 Checklist Tự Đánh Giá
- [ ] Code được thuật toán Binary Search không dính Infinite Loop
- [ ] Giải thích được tại sao Cursor Pagination xài B-Tree Index nhanh hơn Offset

**Ngày tiếp theo:** [Day 9: Heap + Trending Topics →](/dsa/tuan-2/day-9)
