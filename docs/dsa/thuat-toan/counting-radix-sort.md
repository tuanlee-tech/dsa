# Counting Sort & Radix Sort (Sắp Xếp Không So Sánh)

> 💡 **Khái niệm**: Chào mừng bạn đến với thế giới hack tốc độ! Nếu Quick Sort, Merge Sort bị kẹt ở giới hạn tốc độ Toán học là `O(N log N)` (Vì chúng là thuật toán "So sánh" 2 số với nhau). Thì **Counting Sort** và **Radix Sort** phá vỡ định luật đó, đạt tốc độ **O(N)** vì chúng... hoàn toàn không dùng phép toán So sánh (`<`, `>`).

## 1. Counting Sort (Sắp Xếp Đếm)

**Điều kiện kiên quyết:** Các số trong mảng phải là **Số nguyên dương (Integer)** và nằm trong một dải giá trị rất nhỏ (Ví dụ: Từ 0 đến 100).

**Analogy:** Sắp xếp hàng ngàn bài thi có điểm từ 0 đến 10. 
Bạn không cần lấy điểm của A so sánh với B. Bạn tạo 11 cái hộp (Hộp số 0, Hộp số 1... Hộp số 10). Bạn cầm bài thi, điểm 7 thì thả vào Hộp 7. Sau đó, bạn lấy bài từ Hộp 0 ra đến Hộp 10. Thế là xong!

### Big O Analysis (Counting Sort)
| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Thời gian| **O(N + K)** | K là giá trị lớn nhất trong mảng (Số cái hộp). N là số lượng phần tử. |
| Không gian| **O(K)** | Phải tạo mảng độ dài K để đếm. Nếu K là 1 Tỷ, RAM sẽ nổ (Tràn RAM). |

---

## 2. Radix Sort (Sắp Xếp Theo Cơ Số)

Counting Sort bị nhược điểm là nếu có một số như 1,000,000, nó phải tạo mảng dài 1 triệu phần tử dù chỉ có vài chục số cần sắp xếp.
**Radix Sort ra đời để khắc phục điều đó!**

**Cách hoạt động:** Nó gọi Counting Sort nhiều lần.
1. Đầu tiên, xếp các số theo chữ số hàng Đơn vị (0-9).
2. Sau đó, xếp lại theo chữ số hàng Chục (0-9).
3. Sau đó xếp theo hàng Trăm (0-9)... Cứ thế đến chữ số lớn nhất.

### Big O Analysis (Radix Sort)
| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Thời gian| **O(D * (N + K))** | D là độ dài của con số lớn nhất (Ví dụ 1,000,000 có D=7). K ở đây bằng 10 (Chỉ có các chữ số từ 0-9). Rút gọn: **O(N)**. |

---

## 3. Ứng dụng trong System Design

- **Xếp hạng Game FPS:** Nếu hệ thống rank game của bạn chỉ có điểm số từ 0 - 5000 (Elo). Cứ dùng Counting Sort! Sắp xếp 1 triệu game thủ có rank từ 0-5000 chỉ tốn đúng O(N), cực nhanh và tốn siêu ít tài nguyên (chỉ 5000 ô nhớ).
- **Phân loại độ tuổi (Analytics):** Thống kê và sắp xếp dữ liệu 10 triệu User theo độ tuổi (từ 1 đến 100 tuổi).
- **Hệ thống chuỗi DNA / Sắp xếp IPv4:** Radix sort thích hợp cho các dữ liệu có cấu trúc fix cứng độ dài.

---

## 4. Code Implementation (Radix Sort căn bản)

::: code-group

```javascript [JavaScript (Counting Sort Mở Rộng cho Radix)]
// Hàm Helper lấy ra chữ số ở vị trí place (0 là hàng đơn vị, 1 là hàng chục...)
function getDigit(num, place) {
  return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
}

// Hàm Helper đếm xem mảng có số nào dài nhất (D chữ số)
function digitCount(num) {
  if (num === 0) return 1;
  return Math.floor(Math.log10(Math.abs(num))) + 1;
}

function mostDigits(nums) {
  let maxDigits = 0;
  for (let i = 0; i < nums.length; i++) {
    maxDigits = Math.max(maxDigits, digitCount(nums[i]));
  }
  return maxDigits;
}

// === THUẬT TOÁN RADIX SORT CHÍNH ===
function radixSort(arr) {
  const maxDigitCount = mostDigits(arr); // D

  // Vòng lặp từ hàng đơn vị, chục, trăm...
  for (let k = 0; k < maxDigitCount; k++) {
    
    // Tạo 10 cái "Hộp" (Buckets) tương ứng chữ số 0-9
    let digitBuckets = Array.from({ length: 10 }, () => []);
    
    // Đổ các số vào Hộp tương ứng với chữ số hàng k
    for (let i = 0; i < arr.length; i++) {
      let digit = getDigit(arr[i], k);
      digitBuckets[digit].push(arr[i]);
    }
    
    // Gom các hộp lại thành 1 mảng dẹt (Mới chỉ sắp xếp xong hàng k)
    arr = [].concat(...digitBuckets);
  }
  
  return arr;
}

console.log(radixSort([23, 345, 5467, 12, 2345, 9852])); 
// [12, 23, 345, 2345, 5467, 9852]
```
:::

## 5. Cạm bẫy thực tế
- Nếu O(N) của Radix Sort thần thánh thế, sao không ai xài nó làm Default Sort thay cho Quick Sort O(N log N)?
- Trả lời: Mặc dù Big O của nó là O(N), nhưng "Hằng số" bí mật của nó cực cao (Quá trình tạo mảng Hộp, phân rã chữ số). Với các dữ liệu trong thực tế (không phải Integer, hoặc Integer có số quá bự), thì hằng số thao tác của `O(D * N)` thực chất còn **Lâu hơn cả** quá trình so sánh lanh lẹ trong CPU Cache của `O(N log N)` (Quick Sort).
- Hơn nữa, nó chỉ làm việc được với các số Nguyên hoặc String có format chuẩn. Rất khó dùng nó để Sort các Object JSON linh tinh.
