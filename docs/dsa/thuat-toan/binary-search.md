# Binary Search (Tìm Kiếm Nhị Phân)

> 💡 **Khái niệm**: Binary Search là thuật toán tìm kiếm mang tính biểu tượng của Khoa học máy tính. Bằng cách **chia đôi** tập dữ liệu ở mỗi bước, nó biến những khối dữ liệu khổng lồ thành vài thao tác tìm kiếm cực nhanh.

*(Nội dung này mở rộng từ [Day 8: Binary Search + Pagination](/dsa/tuan-2/day-8) trong Lộ trình 30 ngày).*

## 1. Khái niệm cốt lõi

**Điều kiện kiên quyết:** Dữ liệu BẮT BUỘC phải được **sắp xếp (Sorted)** trước khi dùng Binary Search. (Nếu chưa sắp xếp, bạn phải dùng Linear Search, hoặc Sort nó rồi mới Binary Search).

**Analogy (Hình ảnh ẩn dụ):**
Trò chơi đoán số từ 1 đến 100. Người quản trò nghĩ số 73.
- Lần 1: Bạn đoán 50. Người quản trò bảo: "Lớn hơn". (Loại bỏ ngay lập tức 50 số từ 1-50).
- Lần 2: Bạn đoán 75. Người quản trò bảo: "Nhỏ hơn". (Loại bỏ các số từ 75-100).
- Lần 3: Bạn đoán 62...
Cứ như vậy, chỉ cần tối đa 7 lần đoán (log₂ 100 ≈ 6.64) là bạn tìm ra số chính xác!

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Thời gian (Time) | **O(log n)** | Mỗi bước giảm kích thước bài toán đi một nửa. Cực kỳ nhanh! Tìm trong 1 tỷ phần tử chỉ tốn ~30 bước. |
| Không gian (Iterative) | **O(1)** | Không dùng thêm bộ nhớ nếu xài vòng lặp `while`. |
| Không gian (Recursive) | **O(log n)**| Tốn bộ nhớ Stack nếu dùng hàm Đệ quy. |

---

## 2. Ứng dụng trong ConnectMe & System

- **Database Indexing:** Ứng dụng lớn nhất của Binary Search là B-Tree Index trong PostgreSQL/MySQL. Giúp tìm user ID 1 triệu trong chớp mắt mà không cần Full Table Scan.
- **Git Bisect:** Lệnh `git bisect` giúp bạn tìm ra chính xác commit nào gây ra lỗi (bug) trong lịch sử hàng ngàn commit bằng cách tự động nhảy đến commit ở giữa để test.
- **Mạng máy tính:** Tính toán dải IP và Subnet mask.
- **Debugging:** Comment (Vô hiệu hóa) một nửa số code. Nếu hết lỗi -> Lỗi ở nửa bị comment. Nếu còn lỗi -> Lỗi ở nửa đang chạy. Cứ thế thu hẹp dần (Binary Search trong thực tế).

---

## 3. Code Implementation

Có 2 cách code Binary Search: Iterative (Vòng lặp) và Recursive (Đệ quy). **Luôn luôn ưu tiên Iterative** vì nó không tốn Call Stack memory.

::: code-group

```javascript [JavaScript (Iterative)]
// Cách KHUYÊN DÙNG: Vòng lặp O(1) Space
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    // ⚠️ QUAN TRỌNG: Công thức chống tràn số (Overflow)
    // Nếu dùng (left + right) / 2, ở C++/Java khi left và right 
    // tiến tới giới hạn 2 tỷ, phép cộng sẽ bị tràn số âm!
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === target) {
      return mid; // Tìm thấy
    } 
    
    if (arr[mid] < target) {
      // Số cần tìm lớn hơn mid -> Cắt bỏ nửa trái
      left = mid + 1;
    } else {
      // Số cần tìm nhỏ hơn mid -> Cắt bỏ nửa phải
      right = mid - 1;
    }
  }

  return -1; // Không tìm thấy
}

console.log(binarySearch([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 23)); // 5
```

```python [Python (Recursive)]
# Cách Đệ quy: Thanh lịch nhưng tốn O(log n) Space
def binary_search_recursive(arr, left, right, target):
    if left > right:
        return -1
        
    mid = left + (right - left) // 2
    
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        # Sang phải
        return binary_search_recursive(arr, mid + 1, right, target)
    else:
        # Sang trái
        return binary_search_recursive(arr, left, mid - 1, target)

arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(binary_search_recursive(arr, 0, len(arr)-1, 23)) # 5
```
:::

## 4. Các Biến Thể Của Binary Search (Phỏng vấn)

Binary Search không chỉ dùng để tìm vị trí chính xác (Exact match). Trong các cuộc phỏng vấn, nó hay được bẻ lái thành các dạng:
- **Tìm vị trí chèn (Search Insert Position):** Tìm vị trí nên chèn một số vào mảng sao cho mảng vẫn giữ tính chất sắp xếp. (Lúc này trả về `left` thay vì `-1`).
- **Tìm First/Last Occurrence:** Mảng có chứa số trùng lặp `[1, 2, 2, 2, 3]`. Tìm vị trí ĐẦU TIÊN hoặc CUỐI CÙNG của số `2`.
- **Tìm kiếm trên Không Gian Đáp Án (Binary Search on Answer):** Khó nhất! Ví dụ bài "Koko Eating Bananas" (LeetCode #875). Đề bài không cho mảng nào cả, chỉ hỏi "Tốc độ ăn chậm nhất là bao nhiêu". Ta Binary Search số tốc độ từ 1 đến N để tìm ra đáp án thỏa mãn.
