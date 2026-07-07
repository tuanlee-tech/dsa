# Pattern Recognition (Nhận Diện Mẫu Thuật Toán)

> 💡 **Khái niệm**: Thay vì học vẹt 1000 bài LeetCode, các cao thủ học theo **Patterns (Các khuôn mẫu cố định)**. Khi đọc một đề bài lạ hoắc, não bộ họ lập tức "quét" từ khóa và phản xạ ngay lập tức thuật toán cần dùng. Đây là bản Cheat Sheet (Phao) để bạn nhận diện Pattern.

## 1. Dạng bài Tìm Chuỗi Con / Dãy Con (Subarray / Substring)

Nếu đề bài hỏi: *"Tìm mảng con có tổng lớn nhất..."*, *"Tìm chuỗi con liên tiếp..."*

- **Pattern 1: Cửa Sổ Trượt (Sliding Window)**
  - Dấu hiệu: Tìm **dãy con LIÊN TIẾP** (Contiguous Subarray) thỏa mãn điều kiện dài nhất/ngắn nhất.
  - Ví dụ: Tìm chuỗi con dài nhất không chứa ký tự lặp lại.
  
- **Pattern 2: Kadane's Algorithm**
  - Dấu hiệu: Tìm tổng lớn nhất của dãy con liên tiếp trong mảng có chứa **SỐ ÂM**.
  
- **Pattern 3: Quy hoạch động (DP / LIS / LCS)**
  - Dấu hiệu: Tìm dãy con **KHÔNG LIÊN TIẾP** (Subsequence) tăng dần, hoặc giống nhau giữa 2 mảng.

---

## 2. Dạng bài Tìm Cặp Số / Biến đổi mảng

- **Pattern 4: Hai con trỏ (Two Pointers)**
  - Dấu hiệu: Mảng **ĐÃ SẮP XẾP**. Tìm 1 cặp số thỏa mãn điều kiện (Ví dụ: Tổng 2 số = Target).
  - Cách làm: 1 con trỏ ở đầu, 1 con trỏ ở cuối. Ép dần vào giữa.
  
- **Pattern 5: Hash Map (Dictionary)**
  - Dấu hiệu: Mảng **CHƯA SẮP XẾP**, và bạn cần đếm tần suất, hoặc tìm xem một số đã xuất hiện trước đó chưa. (Tối ưu vòng lặp O(N²) thành O(N)).
  
- **Pattern 6: Ngăn xếp đơn điệu (Monotonic Stack)**
  - Dấu hiệu: Tìm phần tử **Lớn hơn/Nhỏ hơn TIẾP THEO** nằm bên phải hoặc bên trái. (Next Greater Element).
  - Ví dụ: Cho mảng nhiệt độ, tính xem bao nhiêu ngày nữa thì trời ấm hơn.

---

## 3. Dạng bài về Top K / Lớn nhất / Nhỏ nhất

- **Pattern 7: Heaps (Priority Queue)**
  - Dấu hiệu: Tìm **K phần tử lớn nhất/nhỏ nhất**, "Thường xuyên nhất (Most frequent)", "Top K...".
  - Lưu ý: Tìm Top K Lớn Nhất thì dùng Min-Heap (Kích thước K).
  
- **Pattern 8: Binary Search (Tìm kiếm nhị phân)**
  - Dấu hiệu 1: Tìm 1 số trong mảng **ĐÃ SẮP XẾP** (Đòi O(log N)).
  - Dấu hiệu 2: Tìm "Số nhỏ nhất thỏa mãn...", "Tốc độ chậm nhất có thể...". Đề bài không cho mảng, nhưng đáp án nằm trong một **Giới hạn rõ ràng (Range)**. -> Binary Search On Answer.

---

## 4. Dạng bài Đồ Thị & Cây (Tree / Graph)

- **Pattern 9: DFS (Đệ quy / Chiều sâu)**
  - Dấu hiệu: Phân cụm đồ thị, Đếm số hòn đảo (Number of Islands), Duyệt cây nhị phân (In-order, Pre-order).
  
- **Pattern 10: BFS (Queue / Chiều rộng)**
  - Dấu hiệu: Tìm **Đường đi ngắn nhất** (Shortest Path) trên ma trận/đồ thị KHÔNG CÓ TRỌNG SỐ (Khoảng cách giữa các đỉnh bằng nhau). Hoặc Duyệt cây theo Tầng (Level Order).
  
- **Pattern 11: Dijkstra / A***
  - Dấu hiệu: Tìm đường đi ngắn nhất trên đồ thị **CÓ TRỌNG SỐ TÍCH CỰC** (Khoảng cách có giá trị khác nhau).
  
- **Pattern 12: Topological Sort (Thuật toán Kahn)**
  - Dấu hiệu: Đề bài yêu cầu sắp xếp thứ tự thực thi có **Điều kiện tiên quyết (Prerequisites)**. Có tính Phụ thuộc (A phải xong mới làm B). Hoặc hỏi đồ thị có Vòng lặp không.
  
- **Pattern 13: Union Find (Disjoint Set)**
  - Dấu hiệu: Đồ thị **ĐỘNG** (Các cạnh được thêm vào dần dần). Hỏi xem 2 đỉnh có nằm trong cùng một nhóm (Connected) không. Hoặc tìm Cây khung nhỏ nhất (Kruskal).

---

## 5. Dạng bài Sinh tổ hợp / Đường đi (All possibilities)

- **Pattern 14: Backtracking (Quay lui)**
  - Dấu hiệu: Yêu cầu sinh ra **TẤT CẢ** các hoán vị (Permutations), Tổ hợp (Combinations), Tạo chữ từ ma trận vuông (Boggle / Word Search), Giải Sudoku, N-Queens.
  
- **Pattern 15: Quy hoạch động (Dynamic Programming)**
  - Dấu hiệu 1: Từ khóa **"Tổng số cách..." (Number of ways)**, "Số bước ít nhất...", "Lợi nhuận lớn nhất...".
  - Dấu hiệu 2: Bạn thử dùng Backtracking nhưng bị lỗi Time Limit Exceeded (Vì bài toán có tính lặp lại trạng thái cũ).
  - Cách giải quyết: Suy nghĩ từ Đáy lên Đỉnh (Bottom-Up) và điền bảng 1D hoặc 2D.

## Lời Kết

Chúc mừng bạn đã đi đến những dòng cuối cùng của Khóa học **DSA Mastery & System Design**! 
Từ những bước chân ngây ngô tại Startup ConnectMe, bạn đã làm chủ từ Cấu trúc dữ liệu căn bản cho đến những kiến trúc phân tán hàng tỷ người dùng. Hãy tự tin mang những vũ khí (Pattern) này bước vào phòng phỏng vấn, và thể hiện tố chất của một Kỹ sư phần mềm đẳng cấp Thế giới. Chúc bạn thành công! 🚀
