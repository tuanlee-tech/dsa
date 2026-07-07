# Big O Analysis Guide (Cẩm Nang Đánh Giá Độ Phức Tạp)

> 💡 **Khái niệm**: Big O Notation (Ký pháp O lớn) là ngôn ngữ toán học dùng để miêu tả **tốc độ thuật toán của bạn chậm đi bao nhiêu** khi kích thước dữ liệu (N) tăng lên đến Vô Cực. Nó không đo lường bằng số "Giây" (Vì mỗi máy tính có tốc độ CPU khác nhau).

## 1. Hệ Bậc Thang Của Big O (Từ Nhanh tới Chậm)

Dưới đây là xếp hạng các độ phức tạp từ xịn nhất đến tệ nhất. Hãy cố gắng ép code của bạn lên hạng càng cao càng tốt.

### 1. O(1) - Constant Time (Tốc độ ánh sáng)
- **Đặc điểm:** Dù dữ liệu là 1 phần tử hay 1 Tỷ phần tử, code vẫn chạy mất đúng 1 bước.
- **Dấu hiệu:** Đọc Array theo index (`arr[5]`), Đọc/Ghi Hash Map (`map.get(key)`). Phép toán số học cơ bản.

### 2. O(log N) - Logarithmic (Tuyệt đỉnh)
- **Đặc điểm:** Khi dữ liệu tăng GẤP ĐÔI, thuật toán chỉ tốn THÊM 1 BƯỚC. (Để tìm trong 4 tỷ phần tử, chỉ tốn 32 bước).
- **Dấu hiệu:** Cứ thấy bài nào có đặc tính "Chia đôi" dữ liệu. (Binary Search, Thao tác trên cây BST, Cập nhật Heap).

### 3. O(N) - Linear Time (Cân bằng)
- **Đặc điểm:** Dữ liệu tăng gấp 10, thời gian chạy gấp 10. Tỉ lệ thuận.
- **Dấu hiệu:** Vòng lặp `for` hoặc `while` duyệt mảng từ đầu đến cuối 1 lần. (Two Pointers, Sliding Window).

### 4. O(N log N) - Linearithmic (Giới hạn của Sắp xếp)
- **Đặc điểm:** Chậm hơn O(N) một chút xíu. Đây là Tốc Độ Tối Đa (Trần vật lý) của các thuật toán Sắp xếp so sánh.
- **Dấu hiệu:** Hàm `sort()` của mọi ngôn ngữ (Quick Sort, Merge Sort, Heap Sort).

### 5. O(N²) - Quadratic Time (Chậm chạp)
- **Đặc điểm:** Dữ liệu tăng 10 lần, thời gian chạy gấp 100 lần! 
- **Dấu hiệu:** 2 vòng lặp `for` lồng nhau (Nested loops). Bubble Sort. (Trên LeetCode, O(N²) với N=10^5 thường bị lỗi Time Limit Exceeded - TLE).

### 6. O(2^N) - Exponential (Bùng nổ cấp số nhân)
- **Đặc điểm:** Dữ liệu chỉ cần n=50, máy tính chạy ngàn năm mới xong.
- **Dấu hiệu:** Đệ quy sinh nhánh không dùng Memoization (Ví dụ dãy Fibonacci đệ quy thuần).

### 7. O(N!) - Factorial (Đáy xã hội)
- **Đặc điểm:** Chậm khủng khiếp.
- **Dấu hiệu:** Bài toán Sinh Hoán Vị (Tạo mọi chữ số có thể từ mảng). Bài toán Người Chào Hàng (Traveling Salesman) vét cạn.

---

## 2. Bí Quyết Nhẩm Nhanh Big O Khi Code

1. **Vứt bỏ Hằng số:** 
   - `O(2N)` hay `O(100N)` đều phải làm tròn thành **O(N)**. Vì khi N tiến tới 1 Tỷ, con số hằng số (100) chả có ý nghĩa gì.
2. **Chỉ giữ lại Kẻ Mạnh Nhất:** 
   - Nếu code của bạn có 1 vòng lặp O(N), sau đó là vòng lặp lồng nhau O(N²). Tổng là `O(N² + N)`. 
   - Khi đi phỏng vấn, chỉ cần đọc Kẻ mạnh nhất: **O(N²)**.
3. **Phân biệt N và M:**
   - Nếu bạn lặp qua Mảng A (N phần tử), và bên trong lặp qua Mảng B (M phần tử). 
   - Độ phức tạp không phải O(N²), mà là **O(N * M)**. (Phải chỉ rõ 2 biến số khác nhau).

---

## 3. Mối Tương Quan Bất Biến: Time vs Space (Thời gian & Không gian)

Trong Khoa học máy tính, không có bữa trưa miễn phí. Trừ một số thuật toán thiên tài, bạn thường xuyên phải đối mặt với Quyết định Đánh đổi (Trade-offs):
**Muốn TỐC ĐỘ NHANH -> Phải hy sinh BỘ NHỚ RAM (Space).**

**Ví dụ kinh điển:**
Bạn có 1 mảng tìm cặp số có tổng bằng Target.
- **Cách 1 (Tiết kiệm RAM):** 2 vòng lặp lồng nhau. Tốn O(1) Space, nhưng chậm chạp O(N²) Time.
- **Cách 2 (Tiết kiệm Thời gian):** Dùng Hash Map lưu các số. Chạy nhanh vèo vèo O(N) Time. Nhưng Hash Map tạo ra một đống Object làm tràn RAM -> Tốn O(N) Space.

Khi phỏng vấn, luôn chuẩn bị sẵn câu trả lời: *"Hệ thống của công ty mình đang ưu tiên tiết kiệm RAM hay ưu tiên tốc độ phản hồi?"* để chọn thuật toán phù hợp.

## 4. Đoán Kích Thước Dữ Liệu (Hack Constraints)
Trên LeetCode hoặc HackerRank, hãy nhìn vào mục **Constraints (Điều kiện đầu vào)**:
- Nếu $N \le 10$: Thuật toán O(N!) hoặc Backtracking.
- Nếu $N \le 20$: Thuật toán O(2^N) hoặc Backtracking.
- Nếu $N \le 10^3$: Có thể dùng O(N²).
- Nếu $N \le 10^5$: BẮT BUỘC dùng O(N) hoặc O(N log N).
- Nếu $N \ge 10^9$: BẮT BUỘC dùng O(log N) (Binary Search) hoặc Toán học O(1).
