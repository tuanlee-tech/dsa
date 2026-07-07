# Quick Sort (Sắp Xếp Nhanh)

> 💡 **Khái niệm**: Quick Sort là một trong những thuật toán sắp xếp nổi tiếng và được sử dụng rộng rãi nhất thế giới. Dựa trên tư tưởng **Divide and Conquer (Chia để trị)**, nó chọn một điểm tựa (Pivot), hất mọi thứ nhỏ hơn qua trái, mọi thứ lớn hơn qua phải.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Lớp học đang xếp hàng lộn xộn. Lớp trưởng (Pivot) bước lên. Lớp trưởng hô: "Ai lùn hơn tớ đứng qua bên trái, ai cao hơn đứng qua bên phải!".
Bây giờ, lớp chia làm 2 nửa. Lớp trưởng **chắc chắn** đã đứng đúng vị trí của mình ở giữa. 
Tiếp theo, lớp trưởng chỉ định 1 bạn bên nhóm Trái làm Pivot mới, và 1 bạn bên nhóm Phải làm Pivot mới. Cứ lặp lại (đệ quy) như vậy, cả lớp sẽ tự động thành hàng thẳng.

### Quá trình phân hoạch (Partitioning):
Sức mạnh của Quick Sort nằm ở bước Partition. Các thuật toán như C++ `std::sort()` hay JS `Array.prototype.sort()` của V8 Engine ngầm bên dưới sử dụng biến thể của Quick Sort.

### Big O Analysis

| Thao tác | Cây phân nhánh đều (Average) | Cây lệch (Worst Case) |
|----------|------------------------------|-----------------------|
| Thời gian| **O(N log N)** | **O(N²)** |
| Không gian| **O(log N)** (Call stack) | O(N) |

**Worst Case O(N²) xảy ra khi nào?**
Khi mảng *đã được sắp xếp sẵn* hoặc *sắp xếp ngược*, và bạn xui xẻo luôn chọn phần tử ĐẦU HOẶC CUỐI làm Pivot. Khi đó, nó không chia làm 2 nửa, mà chia làm (0 và N-1). 
*Cách fix:* Chọn Pivot là phần tử ở GIỮA mảng, hoặc Random ngẫu nhiên một phần tử.

---

## 2. Ứng dụng trong ConnectMe & System

- **Database Order By:** Mặc dù B-Tree có sẵn index, nếu bạn gõ lệnh SQL `ORDER BY non_indexed_column`, database engine sẽ phải lôi dữ liệu lên RAM và dùng QuickSort (hoặc External Sort nếu quá to) để sắp xếp.
- **Render Feed:** Nếu bạn lấy dữ liệu bài viết từ nhiều nguồn/dịch vụ khác nhau (Ví dụ 10 bài từ Twitter, 10 bài từ Instagram) và muốn hòa quyện chúng vào 1 mảng hiển thị theo thời gian, bạn cần Quick Sort mảng kết quả đó.
- **Thống kê:** Sắp xếp danh sách điểm số học sinh để lấy ra Top 10, Top 100. (Tuy nhiên, dùng Heap Sort sẽ tối ưu hơn cho bài toán Top K).

---

## 3. Code Implementation

Có nhiều cách viết QuickSort, nhưng cách dùng mảng phụ (cách 1) rất dễ nhớ tuy tốn RAM. Cách chuẩn mực (cách 2 - In-place hoán đổi con trỏ) khó hiểu hơn nhưng chuẩn công nghiệp (Memory = O(1) không tính stack).

::: code-group

```javascript [JavaScript (Dễ hiểu nhưng tốn RAM)]
function quickSortNaive(arr) {
  // Điều kiện dừng đệ quy
  if (arr.length <= 1) return arr;

  // Chọn phần tử cuối cùng làm Pivot (Có thể chọn random)
  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];

  // Phân loại sang trái/phải
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  // Đệ quy 2 nửa và ghép lại với Pivot ở giữa
  return [...quickSortNaive(left), pivot, ...quickSortNaive(right)];
}

console.log(quickSortNaive([10, 80, 30, 90, 40, 50, 70])); 
// [10, 30, 40, 50, 70, 80, 90]
```

```javascript [JavaScript (Chuẩn công nghiệp - In-place)]
function quickSort(arr, left = 0, right = arr.length - 1) {
  if (left < right) {
    // 1. Phân hoạch mảng, lấy ra vị trí cuối cùng của Pivot
    const pivotIndex = partition(arr, left, right);
    
    // 2. Đệ quy nửa trái (không lấy pivot)
    quickSort(arr, left, pivotIndex - 1);
    
    // 3. Đệ quy nửa phải (không lấy pivot)
    quickSort(arr, pivotIndex + 1, right);
  }
  return arr;
}

function partition(arr, left, right) {
  // Lấy phần tử cuối làm pivot (Có thể đổi sang Mid để tránh Worst Case)
  const pivot = arr[right]; 
  
  // i trỏ đến vị trí của phần tử nhỏ hơn pivot cuối cùng
  let i = left - 1; 

  for (let j = left; j < right; j++) {
    // Nếu gặp phần tử nhỏ hơn pivot, quăng nó về vùng bên trái (swap với i)
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  // Cuối cùng, nhét Pivot vào vị trí chính giữa 2 vùng
  [arr[i + 1], arr[right]] = [arr[right], arr[i + 1]];
  
  // Trả về vị trí của Pivot
  return i + 1; 
}
```
:::

## 4. So sánh với các thuật toán khác
Tại sao QuickSort được dùng làm hàm `sort()` mặc định trong đa số ngôn ngữ thay vì Merge Sort?
- Dù đều là `O(N log N)`, QuickSort **in-place** không tốn thêm bộ nhớ mảng phụ (Merge Sort tốn O(N) bộ nhớ).
- Nhờ việc truy cập mảng liên tiếp, QuickSort được hưởng lợi cực lớn từ **CPU Cache (L1/L2 Cache locality)**, giúp nó chạy thực tế nhanh hơn các thuật toán khác từ 2-3 lần (Constant Factor nhỏ).
