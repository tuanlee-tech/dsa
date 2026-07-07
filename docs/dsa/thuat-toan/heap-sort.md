# Heap Sort (Sắp Xếp Vun Đống)

> 💡 **Khái niệm**: Heap Sort là một thuật toán sắp xếp dựa trên cấu trúc dữ liệu **Max Heap** (Hoặc Min Heap). Tư tưởng của nó là lôi phần tử lớn nhất (nằm ở đỉnh Đống) ra khỏi mảng, rồi nhét nó về cuối mảng, cứ thế lặp lại cho đến khi mảng được sắp xếp tăng dần.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Tưởng tượng bạn tổ chức một cuộc thi tìm người khỏe nhất. Bạn cho tất cả mọi người đấu với nhau để xây dựng một cái "Đài danh vọng" (Max Heap).
- Người đứng trên đỉnh đài (Root) chắc chắn là người khỏe nhất. Bạn mời anh ta bước xuống bục và đi về phía cuối phòng (vị trí cuối mảng).
- Chỗ trên đỉnh đài trống, người khỏe thứ nhì sẽ tự động leo lên thế chỗ (Quá trình Sink Down).
- Bạn lại mời anh thứ nhì xuống đứng cạnh anh thứ nhất. Cứ thế, những người khỏe nhất dần dần lùi về cuối phòng tạo thành một hàng dọc thứ tự từ yếu đến khỏe.

### Big O Analysis

| Thao tác | Mọi trường hợp (Tốt/Xấu/Trung bình) | Giải thích |
|----------|------------------------------------|------------|
| Thời gian| **O(N log N)** | Tốn O(N) để xây Heap. Tốn N lần rút phần tử lớn nhất ra (Mỗi lần rút tốn `log N`). Tổng là N log N. |
| Không gian| **O(1)** | Sắp xếp **In-place** (Tại chỗ) ngay trên mảng ban đầu, không tốn thêm 1 Byte RAM nào! |

---

## 2. Ứng dụng trong ConnectMe & System

- **Hệ thống nhúng / Nhân Linux:** Tuy Quick Sort nhanh hơn, nhưng Heap Sort được Kernel Linux sử dụng trong một số ngữ cảnh vì nó ĐẢM BẢO thời gian chạy tệ nhất (Worst Case) vẫn là `O(N log N)` và nó **chỉ tốn `O(1)` bộ nhớ**. Quick Sort nếu xui xẻo có thể rơi vào O(N²) và làm nổ Stack (tốn O(log N) RAM).
- **IntroSort (Thuật toán Lai):** Ngôn ngữ C++ dùng thuật toán IntroSort (`std::sort`). Nó bắt đầu chạy bằng QuickSort cho nhanh. Nhưng nếu nó thấy đệ quy đi quá sâu (dấu hiệu sắp rơi vào Worst Case O(N²)), nó lập tức "quay xe" chuyển sang dùng Heap Sort để an toàn.
- **Top K Elements:** Như đã nhắc ở bài Heap, bài toán tìm 10 Hashtag hot nhất, 10 User top server... bản chất chính là chạy 10 bước đầu tiên của thuật toán Heap Sort.

---

## 3. Code Implementation

Quá trình Heap Sort gồm 2 giai đoạn:
1. **Heapify (Xây đống):** Biến một mảng lộn xộn thành một Max Heap hợp lệ.
2. **Sort down (Xếp giảm dần):** Lấy Max ở index `0` đổi chỗ với phần tử cuối cùng, cắt đuôi mảng, rồi bảo thằng mới leo lên đỉnh tự `sink_down` để Max mới hiện ra.

::: code-group

```javascript [JavaScript (In-place)]
// Hàm vun lại một nhánh để duy trì tính chất Max Heap (Sink down)
function heapify(arr, length, parentIndex) {
  let largest = parentIndex;
  const left = 2 * parentIndex + 1;
  const right = 2 * parentIndex + 2;

  // Nếu con trái lớn hơn cha
  if (left < length && arr[left] > arr[largest]) {
    largest = left;
  }

  // Nếu con phải lớn hơn kẻ lớn nhất hiện tại
  if (right < length && arr[right] > arr[largest]) {
    largest = right;
  }

  // Nếu cha không phải lớn nhất, đổi chỗ cha với thằng con lớn nhất
  if (largest !== parentIndex) {
    [arr[parentIndex], arr[largest]] = [arr[largest], arr[parentIndex]];
    
    // Đệ quy tiếp xuống dưới để kiểm tra xem thằng con sau khi rớt xuống có vi phạm luật không
    heapify(arr, length, largest);
  }
}

function heapSort(arr) {
  const length = arr.length;

  // Giai đoạn 1: Build Max Heap
  // Bắt đầu từ Node cha cuối cùng (Math.floor(length/2) - 1) lùi dần về Root(0)
  for (let i = Math.floor(length / 2) - 1; i >= 0; i--) {
    heapify(arr, length, i);
  }

  // Giai đoạn 2: Trích xuất phần tử
  for (let i = length - 1; i > 0; i--) {
    // Di chuyển Root (Max) hiện tại về cuối mảng
    [arr[0], arr[i]] = [arr[i], arr[0]];

    // Gọi lại heapify trên mảng đã bị thu hẹp (độ dài = i) 
    // để tìm Max mới đẩy lên Root
    heapify(arr, i, 0);
  }

  return arr;
}

const arr = [12, 11, 13, 5, 6, 7];
console.log(heapSort(arr)); // [5, 6, 7, 11, 12, 13]
```

```python [Python]
def heapify(arr, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2
    
    if left < n and arr[left] > arr[largest]:
        largest = left
        
    if right < n and arr[right] > arr[largest]:
        largest = right
        
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)

def heap_sort(arr):
    n = len(arr)
    
    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
        
    # Extract elements
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i] # Đổi chỗ
        heapify(arr, i, 0)
```
:::

## 4. Tóm tắt đặc tính
Dù Heap Sort được ca tụng vì tính "Ổn định phong độ" (Luôn `O(N log N)`) và "Tiết kiệm" (Không tốn bộ nhớ). Tại sao nó ít được dùng trong thực tế hơn Quick Sort?
- **Nhược điểm 캐시 (Cache Miss):** Heap Sort nhảy loạn xạ khắp mảng (Từ cha xuống con: index `i` sang `2i`). Máy tính cực ghét truy cập bộ nhớ nhảy cóc. Quick Sort truy cập bộ nhớ liền kề (sequential access) nên CPU xử lý trơn tru hơn nhiều. Vì vậy, trên cùng mảng 1 triệu phần tử, Heap Sort thường chạy lâu gấp đôi Quick Sort.
- Heap Sort **Không Stable** (Không giữ nguyên thứ tự ban đầu của các giá trị bằng nhau).
