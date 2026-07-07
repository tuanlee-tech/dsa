# Merge Sort (Sắp Xếp Trộn)

> 💡 **Khái niệm**: Merge Sort là một tuyệt tác của chiến lược **Divide and Conquer (Chia để trị)**. Nó chia mảng ra làm 2 nửa liên tục cho đến khi mỗi nửa chỉ còn 1 phần tử. Sau đó, nó "Trộn" (Merge) các nửa này lại một cách khéo léo để tạo thành mảng đã sắp xếp.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Bạn có 2 xấp bài úp trên bàn. Xấp A và Xấp B **đã được xếp theo thứ tự**. Làm sao để nhập 2 xấp thành 1?
Bạn chỉ việc lật lá trên cùng của 2 xấp. Lá nào nhỏ hơn, rút ra bỏ vào xấp mới. Cứ thế lặp lại. Đây chính là hàm **Merge**.

**Quy trình Merge Sort:**
1. **Chia (Divide):** Cắt mảng làm đôi. Mảng 8 phần tử -> 2 mảng 4 -> 4 mảng 2 -> 8 mảng 1 phần tử.
2. **Trộn (Merge):** Mảng 1 phần tử coi như đã tự sắp xếp. Bắt đầu gộp ngược lại: 2 mảng 1 -> 1 mảng 2 (đã sắp xếp). 2 mảng 2 -> 1 mảng 4. 2 mảng 4 -> 1 mảng 8.

### Big O Analysis

| Thao tác | Mọi trường hợp | Giải thích |
|----------|----------------|------------|
| Thời gian| **O(N log N)** | Chiều cao cây chia là `log N`. Ở mỗi tầng, tốn `N` thao tác để trộn lại. |
| Không gian| **O(N)** | Tốn RAM để tạo các mảng phụ (left, right) trong quá trình trộn. |

Điểm mạnh của Merge Sort là **Cực kỳ Ổn định (Stable)**. Không bao giờ bị rớt xuống O(N²) như Quick Sort.

---

## 2. Ứng dụng trong ConnectMe & System

- **External Sort (Sắp xếp dữ liệu siêu lớn):** Như đã học ở [Day 27](/dsa/tuan-4/day-27), khi bạn có 1TB dữ liệu Logs mà RAM chỉ có 8GB. Quick Sort "Bó tay". Ta dùng Merge Sort: Chia file thành hàng trăm mảnh nhỏ, tự Sort từng mảnh, sau đó gọi hàm Merge để trộn các file lại với nhau (Đọc dần từ đĩa cứng lên).
- **Hệ phân tán (Distributed Sorting):** Nền tảng MapReduce/Hadoop/Spark dùng Merge Sort để chia nhỏ công việc sắp xếp cho 1000 máy chủ, sau đó trộn (Reduce) kết quả lại.
- **Sắp xếp Linked List:** Nếu cấu trúc dữ liệu là Danh sách liên kết, Merge Sort vượt trội hơn Quick Sort vì thao tác gộp con trỏ không cần cấp phát thêm bộ nhớ.

---

## 3. Code Implementation

Thuật toán gồm 2 phần rõ rệt: Hàm đệ quy chia mảng (MergeSort) và hàm gộp mảng (Merge).

::: code-group

```javascript [JavaScript]
// 1. Hàm Gộp 2 mảng ĐÃ SẮP XẾP
function merge(left, right) {
  let result = [];
  let i = 0; // Con trỏ mảng left
  let j = 0; // Con trỏ mảng right

  // Chạy vòng lặp so sánh phần tử của 2 mảng
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  // Nếu một mảng đã hết, mảng kia còn dư thì hốt trọn bỏ vào cuối
  while (i < left.length) {
    result.push(left[i]);
    i++;
  }
  while (j < right.length) {
    result.push(right[j]);
    j++;
  }

  return result;
}

// 2. Hàm Chia để Trị
function mergeSort(arr) {
  // Điều kiện dừng: Mảng có 1 hoặc 0 phần tử là đã tự sắp xếp
  if (arr.length <= 1) return arr;

  // Chia đôi
  const mid = Math.floor(arr.length / 2);
  const leftArray = arr.slice(0, mid);
  const rightArray = arr.slice(mid);

  // Gọi đệ quy để cắt nhỏ tiếp, sau đó Merge ngược lên
  return merge(
    mergeSort(leftArray), 
    mergeSort(rightArray)
  );
}

const arr = [38, 27, 43, 3, 9, 82, 10];
console.log(mergeSort(arr)); // [3, 9, 10, 27, 38, 43, 82]
```

```python [Python]
def merge(left, right):
    result = []
    i = j = 0
    
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
            
    result.extend(left[i:])
    result.extend(right[j:])
    return result

def merge_sort(arr):
    if len(arr) <= 1:
        return arr
        
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    return merge(left, right)
```
:::

## 4. Tóm tắt So sánh: Quick Sort vs Merge Sort
- Chọn **Quick Sort** làm Default Sorting trên RAM (cho Array nhỏ/vừa). Mặc dù Worst Case O(N²), nhưng khả năng tối ưu trên CPU Cache khiến tốc độ thực tế của nó vô địch.
- Chọn **Merge Sort** khi cần **Stable Sort** (Sắp xếp ổn định - giữ nguyên thứ tự ban đầu của các phần tử có giá trị bằng nhau), khi sắp xếp **Linked List**, hoặc khi Dữ liệu **Không nhét vừa RAM (External Sort)**. (Lưu ý: Array.sort() của Chrome/V8 dùng thuật toán lai **Timsort** (Merge Sort + Insertion Sort) để vừa nhanh vừa Ổn định).
