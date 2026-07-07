# Linear Search (Tìm Kiếm Tuyến Tính)

> 💡 **Khái niệm**: Linear Search (Tìm kiếm tuần tự) là thuật toán tìm kiếm nguyên thủy, ngây thơ và dễ hiểu nhất. Quét lần lượt từng phần tử từ đầu đến cuối cho đến khi tìm thấy kết quả.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Làm rơi chìa khóa trên một bãi cỏ dài. Cách duy nhất là bạn phải đi bộ, soi đèn pin từng centimet từ đầu bãi cỏ cho đến cuối bãi cỏ.

**Cách hoạt động:**
- Bắt đầu từ vị trí (index) đầu tiên `0`.
- So sánh `arr[0]` với giá trị cần tìm.
- Nếu đúng -> Trả về kết quả.
- Nếu sai -> Đi sang `arr[1]` và tiếp tục.
- Nếu duyệt hết mà không thấy -> Trả về `Not Found` (-1).

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Thời gian (Time) | **O(n)** | Trong trường hợp tệ nhất, phần tử nằm ở cuối mảng hoặc không tồn tại. |
| Không gian (Space) | **O(1)** | Không tốn thêm bộ nhớ. Chỉ cần một biến chạy `i` (Vòng lặp). |

---

## 2. Khi nào nên và KHÔNG NÊN dùng?

**✅ Nên dùng:**
- Mảng dữ liệu quá NHỎ (Vd: < 100 phần tử). Chi phí sắp xếp hoặc thiết lập thuật toán xịn sẽ đắt hơn cả việc cứ for loop quét qua cho nhanh.
- Dữ liệu hoàn toàn lộn xộn (Unsorted Array) và bạn chỉ cần tìm ĐÚNG 1 LẦN. (Nếu tìm nhiều lần thì nên Sort rồi xài Binary Search, hoặc bỏ vào Hash Map).
- Tìm trong một Linked List. (Vì Linked List không thể nhảy cóc index).

**❌ KHÔNG NÊN dùng (Quy mô System):**
- Tìm kiếm ID trong Database 1 triệu người dùng. (Đó là lý do SQL `SELECT * FROM users WHERE name = 'Tuan'` chạy không có INDEX sẽ làm CPU máy chủ quá tải do Full Table Scan).

---

## 3. Code Implementation

::: code-group

```javascript [JavaScript]
// Cách truyền thống (Dùng vòng lặp)
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // Trả về index
    }
  }
  return -1; // Không tìm thấy
}

const scores = [45, 88, 12, 90, 75];
console.log(linearSearch(scores, 90)); // 3

// --- Các hàm JS Built-in bản chất là Linear Search ---

// 1. indexOf (Trả về index đầu tiên)
console.log(scores.indexOf(90)); // 3

// 2. includes (Trả về true/false)
console.log(scores.includes(12)); // true

// 3. find (Trả về Object thỏa mãn điều kiện)
const users = [{id: 1, name: 'Tuan'}, {id: 2, name: 'Nam'}];
const user = users.find(u => u.name === 'Nam'); // Quét tuyến tính O(N)
```

```python [Python]
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

scores = [45, 88, 12, 90, 75]
print(linear_search(scores, 90)) # 3

# Python built-in features (Bản chất vẫn là Linear Search)
print(90 in scores) # True (Tương đương includes)
print(scores.index(90)) # 3
```
:::

## 4. Tối ưu Linear Search (Mẹo thực tế)

Mặc dù Linear Search là `O(N)`, nhưng trong môi trường thực tế, nếu bạn phải dùng nó, có một vài mẹo nhỏ để tăng tốc độ hằng số (Constant time):

**Mẹo 1: Sentinel Linear Search (Lính canh)**
Bình thường trong vòng lặp `for (i = 0; i < n; i++)`, CPU phải thực hiện 2 phép kiểm tra mỗi bước: (1) `i < n` và (2) `arr[i] == target`.
Ta gán thẳng phần tử cuối mảng `arr[n-1] = target`. Như vậy mảng CHẮC CHẮN chứa target. CPU không cần kiểm tra điều kiện `i < n` nữa, vòng `while (arr[i] !== target)` chạy vèo vèo.

**Mẹo 2: Front Cache (Chuyển lên đầu)**
Nếu bạn build danh sách nhạc. Người ta thường mở các bài hát họ vừa nghe. 
Khi Linear Search tìm thấy `target` ở index `k`, ta hoán đổi (swap) phần tử ở vị trí `k` với vị trí `0`. Lần tìm kiếm sau, nếu họ tìm lại bài hát đó, thuật toán mất đúng `O(1)` thay vì `O(k)`.
