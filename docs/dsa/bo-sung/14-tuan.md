# Lộ Trình 14 Tuần Luyện Tập LeetCode

> 💡 **Khái niệm**: Lý thuyết System Design là để bạn xây dựng hệ thống. Còn thuật toán (LeetCode) là tấm vé (Ticket) để bạn vượt qua được cánh cửa Phỏng vấn của các công ty công nghệ hàng đầu (Big Tech, Unicorn). Lộ trình này dựa trên các Pattern phổ biến nhất, giúp bạn học 1 bài giải được 10 bài.

*(Tham khảo các khái niệm DSA liên quan ở phần [Cấu Trúc Dữ Liệu](/dsa/cau-truc-du-lieu/array-list) và [Thuật Toán](/dsa/thuat-toan/linear-search)).*

## Tại sao lại học theo Pattern?
Thay vì làm 1000 bài LeetCode theo thứ tự random và quên sạch sau 1 tuần. Việc học theo Pattern (Nhận diện mẫu) giúp não bộ bạn tạo ra các "Phản xạ có điều kiện". Nhìn thấy từ khóa A, lấy ngay vũ khí B ra chém.

---

## 🚀 Giai Đoạn 1: Nền tảng Array & String (Tuần 1 - 3)

Đây là giai đoạn bắt buộc phải vững. 40% câu hỏi phỏng vấn dính dáng đến chuỗi và mảng.

### Tuần 1: Hash Map & Two Pointers (Hai con trỏ)
- **Mục tiêu:** Tra cứu O(1) và Tối ưu vòng lặp lồng nhau O(N^2) thành O(N).
- **Các bài kinh điển:**
  - `Two Sum` (Dùng Hash Map)
  - `Valid Anagram`
  - `Valid Palindrome` (Hai con trỏ chạy từ 2 đầu)
  - `Container With Most Water`
  - `3Sum`

### Tuần 2: Sliding Window (Cửa sổ trượt)
- **Dấu hiệu:** "Tìm dãy con (subarray/substring) liên tiếp thỏa mãn điều kiện..."
- **Các bài kinh điển:**
  - `Best Time to Buy and Sell Stock`
  - `Longest Substring Without Repeating Characters`
  - `Minimum Window Substring` (Khó - Kết hợp Hash Map)

### Tuần 3: Stack & Queue
- **Dấu hiệu:** Ngoặc đơn, Xử lý tính toán chuỗi, Undo, Phần tử kề nhau chi phối nhau.
- **Các bài kinh điển:**
  - `Valid Parentheses`
  - `Min Stack`
  - `Evaluate Reverse Polish Notation`
  - `Daily Temperatures` (Monotonic Stack - Stack đơn điệu)

---

## 🌲 Giai Đoạn 2: Binary Tree & Linked List (Tuần 4 - 6)

Tuyệt đối KHÔNG THỂ trượt phỏng vấn phần Tree. Bạn phải code được Tree bằng cả Đệ quy lẫn Iterative (Stack).

### Tuần 4: Linked List
- **Mục tiêu:** Thao tác con trỏ thành thạo. Kỹ thuật Rùa và Thỏ (Fast & Slow pointers).
- **Các bài kinh điển:**
  - `Reverse Linked List` (Code thuộc lòng)
  - `Linked List Cycle`
  - `Merge Two Sorted Lists`
  - `Remove Nth Node From End of List`

### Tuần 5: Binary Tree Traversals (Duyệt cây)
- **Mục tiêu:** DFS (Pre/In/Post-order) và BFS (Level order).
- **Các bài kinh điển:**
  - `Maximum Depth of Binary Tree`
  - `Invert Binary Tree` (Huyền thoại của tác giả Homebrew bị Google đánh trượt)
  - `Binary Tree Level Order Traversal` (Sử dụng Queue)
  - `Lowest Common Ancestor of a Binary Search Tree`

### Tuần 6: Binary Search Tree (BST) & Trie
- **Mục tiêu:** Tính chất Trái nhỏ Phải lớn của BST. Xây dựng bộ tự động điền (Autocomplete).
- **Các bài kinh điển:**
  - `Validate Binary Search Tree`
  - `Kth Smallest Element in a BST`
  - `Implement Trie (Prefix Tree)`
  - `Word Dictionary` (Kết hợp Trie + DFS)

---

## ⚡ Giai Đoạn 3: Nâng cao (Tuần 7 - 10)

Giai đoạn phân loại kỹ sư. Nếu bạn deal lương Senior, đây là vùng chiến sự.

### Tuần 7: Binary Search (Tìm kiếm nhị phân)
- **Mục tiêu:** Không chỉ tìm trên mảng đã sort, mà tìm trên không gian đáp án (Binary Search on Answer).
- **Các bài kinh điển:**
  - `Binary Search`
  - `Search in Rotated Sorted Array`
  - `Find Minimum in Rotated Sorted Array`
  - `Koko Eating Bananas`

### Tuần 8: Heap & Priority Queue
- **Dấu hiệu:** "Tìm K phần tử Lớn nhất/Nhỏ nhất", "Top K Frequent".
- **Các bài kinh điển:**
  - `Kth Largest Element in an Array`
  - `Top K Frequent Elements`
  - `Find Median from Data Stream` (Sử dụng 2 Heaps)

### Tuần 9+10: Graph & Backtracking (Đồ thị & Quay lui)
- **Mục tiêu:** BFS tìm đường ngắn nhất, DFS kết hợp Backtracking tìm mọi khả năng. Union-Find để gom nhóm.
- **Các bài kinh điển:**
  - `Number of Islands` (DFS Đồ thị ô vuông kinh điển)
  - `Clone Graph`
  - `Course Schedule` (Topological Sort)
  - `Word Search` (Backtracking)
  - `Permutations` & `Combination Sum`

---

## 🧠 Giai Đoạn 4: Trùm Cuối (Tuần 11 - 14)

Dynamic Programming (Quy hoạch động). Không phải công ty nào cũng hỏi DP vì nó nặng về Toán, nhưng FAANG chắc chắn sẽ hỏi.

### Tuần 11: DP 1D (Mảng 1 chiều)
- **Các bài kinh điển:**
  - `Climbing Stairs` (Fibonacci)
  - `House Robber`
  - `Coin Change`
  - `Longest Increasing Subsequence` (LIS)

### Tuần 12: DP 2D (Mảng 2 chiều / Ma trận)
- **Các bài kinh điển:**
  - `Unique Paths`
  - `Longest Common Subsequence` (LCS)
  - `Edit Distance`

### Tuần 13+14: Mock Interview & Luyện tốc độ
- Lên Pramp.com hoặc LeetCode Mock Interview để làm bài dưới áp lực 45 phút có người thật giám sát.
- Luyện kỹ năng "Nghĩ tiếng (Think out loud)": Vừa code vừa giải thích thuật toán cho người phỏng vấn nghe.

> 🏁 **Hoàn thành lộ trình này, bạn đã đủ sức đối đầu với bất kỳ cuộc phỏng vấn Technical nào trên thế giới!**
